-- Gaming Ghar Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS gaming_ghar;
USE gaming_ghar;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_phone (phone)
);

-- Create tournaments table
CREATE TABLE IF NOT EXISTS tournaments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  game VARCHAR(50) NOT NULL,
  date_time DATETIME NOT NULL,
  max_participants INT NOT NULL,
  entry_fee DECIMAL(10, 2) NOT NULL,
  description TEXT,
  first_place DECIMAL(10, 2) DEFAULT 0,
  second_place DECIMAL(10, 2) DEFAULT 0,
  third_place DECIMAL(10, 2) DEFAULT 0,
  man_of_match DECIMAL(10, 2) DEFAULT 0,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_game (game),
  INDEX idx_date_time (date_time),
  INDEX idx_created_by (created_by)
);

-- Create tournament_participants table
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
);

-- Sample data (optional)
-- INSERT INTO users (phone, email, username, password) VALUES 
-- ('9841234567', 'user1@example.com', 'gamer1', '$2a$10$...');

-- INSERT INTO tournaments (name, game, date_time, max_participants, entry_fee, description, first_place, second_place, third_place, man_of_match, created_by) VALUES
-- ('PUBG Championship', 'PUBG', '2024-06-24 17:00:00', 100, 500, 'Epic PUBG tournament', 50000, 30000, 20000, 5000, 1);
