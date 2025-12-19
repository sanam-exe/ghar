const jwt = require('jsonwebtoken');
require('dotenv').config();

async function testJoinAPI() {
  try {
    console.log('Testing join tournament API...');
    
    // Create a test JWT token (similar to what the frontend would have)
    const testUser = {
      userId: 24, // Using the user ID from our debug
      email: 'stha994633@gmail.com'
    };
    
    const token = jwt.sign(testUser, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '1h' });
    console.log('Generated test token');
    
    // Test the join tournament functionality directly
    const Tournament = require('./models/Tournament');
    
    console.log('Testing addParticipant function...');
    const result = await Tournament.addParticipant(14, 24); // Tournament ID 14, User ID 24
    
    console.log('Join result:', result);
    console.log('Test completed successfully');
    
  } catch (error) {
    console.error('Test error:', error);
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
  }
}

testJoinAPI();
