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

  static async findById(userId) {
    const query = 'SELECT id, phone, email, username, created_at FROM users WHERE id = ?';
    const [rows] = await pool.execute(query, [userId]);
    
    return rows[0] || null;
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;
