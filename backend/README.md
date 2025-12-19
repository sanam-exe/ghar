# Gaming Ghar Backend

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Create Environment File
Create a `.env` file in the backend directory with:
```
DB_HOST=localhost 
DB_USER=root
DB_PASSWORD=
DB_NAME=gaming_ghar
JWT_SECRET=your_secret_key_here
PORT=5000
```

### 3. Create MySQL Database and Tables

Run these SQL queries in your MySQL client:

```sql
-- Create database
CREATE DATABASE gaming_ghar;
USE gaming_ghar;

-- Create users table
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  phone VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create tournaments table
CREATE TABLE tournaments (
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
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);
```

### 4. Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/profile` - Get user profile (requires token)

### Tournaments
- **GET** `/api/tournaments` - Get all tournaments
- **GET** `/api/tournaments/:id` - Get tournament by ID
- **POST** `/api/tournaments` - Create tournament (requires token)
- **PUT** `/api/tournaments/:id` - Update tournament (requires token)
- **DELETE** `/api/tournaments/:id` - Delete tournament (requires token)
- **GET** `/api/tournaments/creator/my-tournaments` - Get user's tournaments (requires token)

## Request/Response Examples

### Register
**Request:**
```json
POST /api/auth/register
{
  "phone": "9841234567",
  "email": "user@example.com",
  "username": "gamer123",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "userId": 1
}
```

### Login
**Request:**
```json
POST /api/auth/login
{
  "identifier": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "gamer123",
    "phone": "9841234567"
  }
}
```

### Create Tournament
**Request:**
```json
POST /api/tournaments
Authorization: Bearer <token>
{
  "name": "PUBG Championship",
  "game": "PUBG",
  "dateTime": "2024-06-24T17:00:00",
  "maxParticipants": 100,
  "entryFee": 500,
  "description": "Epic PUBG tournament",
  "firstPlace": 50000,
  "secondPlace": 30000,
  "thirdPlace": 20000,
  "manOfMatch": 5000
}
```

**Response:**
```json
{
  "message": "Tournament created successfully",
  "tournamentId": 1
}
```

### Get All Tournaments
**Request:**
```
GET /api/tournaments
```

**Response:**
```json
{
  "tournaments": [
    {
      "id": 1,
      "name": "PUBG Championship",
      "game": "PUBG",
      "date_time": "2024-06-24T17:00:00.000Z",
      "max_participants": 100,
      "entry_fee": "500.00",
      "description": "Epic PUBG tournament",
      "first_place": "50000.00",
      "second_place": "30000.00",
      "third_place": "20000.00",
      "man_of_match": "5000.00",
      "created_by": 1,
      "created_at": "2024-06-20T10:30:00.000Z"
    }
  ]
}
```

## Frontend Integration

See `FRONTEND_INTEGRATION.md` for React/JavaScript examples.
