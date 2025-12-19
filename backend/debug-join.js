const mysql = require('mysql2/promise');
require('dotenv').config();

async function debugJoin() {
  try {
    console.log('Testing database connection...');
    
    // Test connection
    const pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'gaming_ghar',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log('Connected to database');

    // Check if tournament_participants table exists
    const [tables] = await pool.execute("SHOW TABLES LIKE 'tournament_participants'");
    console.log('Tables found:', tables);

    if (tables.length === 0) {
      console.log('tournament_participants table does not exist. Creating it...');
      
      const createTableQuery = `
        CREATE TABLE IF NOT EXISTS tournament_participants (
          id INT PRIMARY KEY AUTO_INCREMENT,
          tournament_id INT NOT NULL,
          user_id INT NOT NULL,
          joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
          UNIQUE KEY unique_participant (tournament_id, user_id),
          INDEX idx_tournament (tournament_id),
          INDEX idx_user (user_id)
        )
      `;
      
      await pool.execute(createTableQuery);
      console.log('tournament_participants table created successfully');
    } else {
      console.log('tournament_participants table already exists');
    }

    // Check if there are any tournaments
    const [tournaments] = await pool.execute('SELECT * FROM tournaments LIMIT 1');
    console.log('Sample tournament:', tournaments[0]);

    // Check if there are any users
    const [users] = await pool.execute('SELECT * FROM users LIMIT 1');
    console.log('Sample user:', users[0]);

    await pool.end();
    console.log('Debug completed successfully');
    
  } catch (error) {
    console.error('Debug error:', error);
  }
}

debugJoin();
