const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Register
exports.register = async (req, res) => {
  try {
    const { phone, email, username, password, confirmPassword } = req.body;

    // Validation
    if (!phone || !email || !username || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = await User.findByEmailOrPhone(email);
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Create user
    const result = await User.create({ phone, email, username, password });

    res.status(201).json({
      message: 'User registered successfully',
      userId: result.insertId
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed', message: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // Validation
    if (!identifier || !password) {
      return res.status(400).json({ error: 'Email/Phone and password are required' });
    }

    // Find user
    const user = await User.findByEmailOrPhone(identifier);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isPasswordValid = await User.verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'your_secret_key',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile', message: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { username, email, phone, password } = req.body;

    // Validate user ID
    if (!userId || isNaN(userId)) {
      console.error('Invalid user ID for update:', userId);
      return res.status(400).json({ 
        error: 'Invalid user ID',
        message: 'User ID is required and must be valid'
      });
    }

    // Check if user exists
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      console.log(`User not found for update: ${userId}`);
      return res.status(404).json({ 
        error: 'User not found',
        message: 'Account does not exist or has been deleted'
      });
    }

    // Prepare update data
    const updateData = {};
    
    if (username && username.trim()) {
      // Check if username is already taken by another user
      const usernameCheck = await User.findByUsername(username.trim());
      if (usernameCheck && usernameCheck.id !== parseInt(userId)) {
        return res.status(409).json({ 
          error: 'Username already taken',
          message: 'This username is already in use by another account'
        });
      }
      updateData.username = username.trim();
    }
    
    if (email && email.trim()) {
      // Check if email is already taken by another user
      const emailCheck = await User.findByEmail(email.trim());
      if (emailCheck && emailCheck.id !== parseInt(userId)) {
        return res.status(409).json({ 
          error: 'Email already taken',
          message: 'This email is already in use by another account'
        });
      }
      updateData.email = email.trim();
    }
    
    if (phone && phone.trim()) {
      // Check if phone is already taken by another user
      const phoneCheck = await User.findByPhone(phone.trim());
      if (phoneCheck && phoneCheck.id !== parseInt(userId)) {
        return res.status(409).json({ 
          error: 'Phone already taken',
          message: 'This phone number is already in use by another account'
        });
      }
      updateData.phone = phone.trim();
    }
    
    // Only update password if provided
    if (password && password.trim()) {
      if (password.length < 6) {
        return res.status(400).json({ 
          error: 'Password too short',
          message: 'Password must be at least 6 characters long'
        });
      }
      updateData.password = password.trim();
    }

    // Validate that at least one field is being updated
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ 
        error: 'No updates provided',
        message: 'At least one field must be provided for update'
      });
    }

    console.log(`Updating user ${userId} with data:`, Object.keys(updateData));

    // Update user in database
    const result = await User.update(userId, updateData);
    
    if (result.affectedRows === 0) {
      console.error(`No rows affected when updating user: ${userId}`);
      return res.status(500).json({ 
        error: 'Update failed',
        message: 'Failed to update profile. Please try again.'
      });
    }

    // Get updated user data
    const updatedUser = await User.findById(userId);

    console.log(`Successfully updated user ${userId}`);

    res.json({ 
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        username: updatedUser.username,
        email: updatedUser.email,
        phone: updatedUser.phone,
        created_at: updatedUser.created_at
      }
    });
  } catch (error) {
    console.error('Update profile error:', {
      error: error.message,
      stack: error.stack,
      userId: req.user?.userId
    });
    
    // Don't expose internal error details to client
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to update profile. Please try again later.'
    });
  }
};

// Delete account
exports.deleteAccount = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Validate user ID
    if (!userId || isNaN(userId)) {
      console.error('Invalid user ID for deletion:', userId);
      return res.status(400).json({ 
        error: 'Invalid user ID',
        message: 'User ID is required and must be valid'
      });
    }
    
    console.log(`Starting account deletion for user ID: ${userId}`);
    
    // Check if user exists before deletion
    const user = await User.findById(userId);
    if (!user) {
      console.log(`User not found for deletion: ${userId}`);
      return res.status(404).json({ 
        error: 'User not found',
        message: 'Account does not exist or has already been deleted'
      });
    }
    
    console.log(`Deleting user: ${user.username} (ID: ${userId})`);
    
    // Delete user from database
    const result = await User.delete(userId);
    
    if (result.affectedRows === 0) {
      console.error(`No rows affected when deleting user: ${userId}`);
      return res.status(500).json({ 
        error: 'Deletion failed',
        message: 'Failed to delete account. Please try again.'
      });
    }

    console.log(`Successfully deleted user ${userId} and all related data`);
    
    res.json({ 
      message: 'Account deleted successfully',
      deletedUser: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Delete account error:', {
      error: error.message,
      stack: error.stack,
      userId: req.user?.userId
    });
    
    // Don't expose internal error details to client
    res.status(500).json({ 
      error: 'Internal server error',
      message: 'Failed to delete account. Please try again later.'
    });
  }
};
