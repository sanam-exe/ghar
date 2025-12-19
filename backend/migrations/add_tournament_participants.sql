-- Add tournament participants table for tracking user registrations
USE gaming_ghar;

CREATE TABLE IF NOT EXISTS tournament_participants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tournament_id INT NOT NULL,
  user_id INT NOT NULL,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('registered', 'confirmed', 'cancelled') DEFAULT 'registered',
  FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_registration (tournament_id, user_id),
  INDEX idx_tournament (tournament_id),
  INDEX idx_user (user_id)
);

-- Add user_stats table for tracking user performance
CREATE TABLE IF NOT EXISTS user_stats (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  total_tournaments INT DEFAULT 0,
  tournaments_won INT DEFAULT 0,
  total_winnings DECIMAL(10, 2) DEFAULT 0,
  best_game VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_stats (user_id)
);
