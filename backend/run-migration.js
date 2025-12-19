const fs = require('fs');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function runMigration() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: 'gaming_ghar',
      multipleStatements: true
    });

    console.log('Connected to database for migration');

    // Read migration file
    const migrationFile = 'backend/migrations/add_tournament_participants.sql';
    const sql = fs.readFileSync(migrationFile, 'utf8');

    // Execute migration
    await connection.query(sql);
    console.log('Migration completed successfully!');

    await connection.end();
  } catch (error) {
    console.error('Migration error:', error.message);
    process.exit(1);
  }
}

runMigration();
