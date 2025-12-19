const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { phone, email, username, password } = userData;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const query = 'INSERT INTO users (phone, email, username, password) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(query, [phone, email, username, hashedPassword]);
    
    return result;
  }

  static async findByEmailOrPhone(identifier) {
    const query = 'SELECT * FROM users WHERE email = ? OR phone = ?';
    const [rows] = await pool.execute(query, [identifier, identifier]);
    
    return rows[0] || null;
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    
    return rows[0] || null;
  }

  static async findByPhone(phone) {
    const query = 'SELECT * FROM users WHERE phone = ?';
    const [rows] = await pool.execute(query, [phone]);
    
    return rows[0] || null;
  }

  static async findByUsername(username) {
    const query = 'SELECT * FROM users WHERE username = ?';
    const [rows] = await pool.execute(query, [username]);
    
    return rows[0] || null;
  }

  static async update(userId, updateData) {
    if (!userId || isNaN(userId)) {
      throw new Error('Invalid user ID provided for update');
    }

    const fields = [];
    const values = [];

    // Build dynamic update query
    if (updateData.username) {
      fields.push('username = ?');
      values.push(updateData.username);
    }
    if (updateData.email) {
      fields.push('email = ?');
      values.push(updateData.email);
    }
    if (updateData.phone) {
      fields.push('phone = ?');
      values.push(updateData.phone);
    }
    if (updateData.password) {
      fields.push('password = ?');
      values.push(updateData.password);
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    const query = `UPDATE users SET ${fields.join(', ')} WHERE id = ?`;
    values.push(userId);

    const [result] = await pool.execute(query, values);
    
    return result;
  }

  static async findById(userId) {
    const query = 'SELECT id, phone, email, username, created_at FROM users WHERE id = ?';
    const [rows] = await pool.execute(query, [userId]);
    
    return rows[0] || null;
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async delete(userId) {
    if (!userId || isNaN(userId)) {
      throw new Error('Invalid user ID provided for deletion');
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      
      // First check if user exists and get their data
      const [userCheck] = await connection.execute('SELECT id, username FROM users WHERE id = ?', [userId]);
      if (userCheck.length === 0) {
        await connection.rollback();
        return { affectedRows: 0 };
      }
      
      console.log(`Deleting user ${userCheck[0].username} (ID: ${userId}) and all related data`);
      
      // Check for dependent data before deletion (optional logging)
      try {
        const [tournamentCount] = await connection.execute(
          'SELECT COUNT(*) as count FROM tournaments WHERE created_by = ?', 
          [userId]
        );
        if (tournamentCount[0].count > 0) {
          console.log(`User has ${tournamentCount[0].count} tournaments that will be deleted`);
        }
      } catch (err) {
        console.log('Could not check tournament count, continuing...');
      }
      
      // Try to delete from user_stats if table exists
      try {
        await connection.execute('DELETE FROM user_stats WHERE user_id = ?', [userId]);
      } catch (err) {
        console.log('user_stats table does not exist or is empty, skipping...');
      }
      
      // Try to delete from tournament_participants if table exists
      try {
        await connection.execute('DELETE FROM tournament_participants WHERE user_id = ?', [userId]);
      } catch (err) {
        console.log('tournament_participants table does not exist or is empty, skipping...');
      }
      
      // Delete user (tournaments will be automatically deleted due to CASCADE)
      const [result] = await connection.execute('DELETE FROM users WHERE id = ?', [userId]);
      
      await connection.commit();
      console.log(`Successfully deleted user ${userId} and all related data`);
      
      return result;
    } catch (error) {
      await connection.rollback();
      console.error('Error deleting user:', {
        error: error.message,
        userId: userId,
        stack: error.stack
      });
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = User;
