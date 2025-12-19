# Gaming Ghar - System Architecture

## Architecture Overview

Gaming Ghar follows a **Three-Tier Architecture** pattern, combining frontend, backend, and database layers for a scalable, maintainable tournament management system.

---

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER (Frontend)                │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   HTML5      │  │    CSS3      │  │ JavaScript   │          │
│  │  Pages       │  │  Styling     │  │ Vanilla (No  │          │
│  │              │  │              │  │ Framework)   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                  │
│  Files: index.html, dashboard.html, reg.html, etc.             │
└────────────────────────────┬─────────────────────────────────────┘
                             │
                    HTTP/REST Requests
                    (Fetch API)
                             │
┌────────────────────────────┴─────────────────────────────────────┐
│                  BUSINESS LOGIC LAYER (Backend)                  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Express.js Server (Node.js)                 │   │
│  │                   (port: 5000)                           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │    Routes        │  │  Controllers     │  │  Middleware  │  │
│  │                  │  │                  │  │              │  │
│  │ • /api/auth      │  │ • authController │  │ • auth.js    │  │
│  │ • /api/tours     │  │ • tourController │  │ (JWT Auth)   │  │
│  │                  │  │                  │  │              │  │
│  └──────────────────┘  └──────────────────┘  └──────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Models (Data Access Layer)                  │   │
│  │                                                          │   │
│  │  ┌─────────────────┐         ┌─────────────────┐        │   │
│  │  │   User.js       │         │ Tournament.js   │        │   │
│  │  │                 │         │                 │        │   │
│  │  │ • create()      │         │ • create()      │        │   │
│  │  │ • findById()    │         │ • getAll()      │        │   │
│  │  │ • findByEmail() │         │ • getById()     │        │   │
│  │  │ • verify()      │         │ • update()      │        │   │
│  │  │                 │         │ • delete()      │        │   │
│  │  └─────────────────┘         └─────────────────┘        │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │            Configuration & Utilities                     │   │
│  │                                                          │   │
│  │  ┌──────────────┐  ┌──────────┐  ┌────────────┐        │   │
│  │  │ database.js  │  │ .env     │  │  package   │        │   │
│  │  │              │  │          │  │  .json     │        │   │
│  │  │ (DB config)  │  │(env vars)│  │(dependencies)      │   │
│  │  └──────────────┘  └──────────┘  └────────────┘        │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
└────────────────────────────┬─────────────────────────────────────┘
                             │
                  SQL Queries
                  (MySQL2/Promise)
                             │
┌────────────────────────────┴─────────────────────────────────────┐
│                    DATA LAYER (Database)                         │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              MySQL Database                              │   │
│  │                                                          │   │
│  │  ┌──────────────────┐      ┌──────────────────────┐    │   │
│  │  │  users table     │      │  tournaments table   │    │   │
│  │  │                  │      │                      │    │   │
│  │  │ • id (PK)        │      │ • id (PK)            │    │   │
│  │  │ • phone (UK)     │      │ • name               │    │   │
│  │  │ • email (UK)     │      │ • game               │    │   │
│  │  │ • username (UK)  │      │ • date_time          │    │   │
│  │  │ • password       │      │ • max_participants   │    │   │
│  │  │ • created_at     │      │ • entry_fee          │    │   │
│  │  │                  │      │ • prizes             │    │   │
│  │  │                  │      │ • created_by (FK)    │    │   │
│  │  │                  │      │ • created_at         │    │   │
│  │  └──────────────────┘      └──────────────────────┘    │   │
│  │                                                          │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Architecture Components

### 1. **Frontend Layer (Presentation Tier)**

**Technology Stack:**
- HTML5 - Semantic markup
- CSS3 - Responsive styling with dark mode support
- Vanilla JavaScript - Interactive features (no frameworks)
- Fetch API - HTTP client for REST communication

**Key Files:**
- `index.html` - Landing page
- `dashboard.html` - Main user interface
- `reg.html` - Registration page
- `homepage.css` - Global styling
- JavaScript code embedded in HTML files

**Characteristics:**
- Single Page Application (SPA) behavior
- Client-side state management using localStorage
- Real-time form validation
- Dark mode toggle feature
- Responsive design for mobile and desktop

---

### 2. **Backend Layer (Business Logic Tier)**

**Technology Stack:**
- Node.js - JavaScript runtime
- Express.js 4.18.2 - Web framework
- bcryptjs - Password hashing
- JWT (jsonwebtoken) - Authentication tokens
- CORS - Cross-origin resource sharing
- body-parser - Request body parsing
- nodemon - Development hot-reload

**Architecture Pattern: MVC (Model-View-Controller)**

#### **Routes** (`/routes`)
- `auth.js` - Authentication endpoints (register, login, profile)
- `tournaments.js` - Tournament CRUD endpoints

#### **Controllers** (`/controllers`)
- `authController.js` - Authentication business logic
- `tournamentController.js` - Tournament operations

#### **Models** (`/models`)
- `User.js` - User data access and operations
- `Tournament.js` - Tournament data access and operations

#### **Middleware** (`/middleware`)
- `auth.js` - JWT verification middleware
- Validates tokens before accessing protected routes

#### **Configuration** (`/config`)
- `database.js` - MySQL connection pool setup
- Environment-based configuration

**Key Features:**
- RESTful API design
- JWT-based authentication
- Promise-based async operations
- Error handling middleware
- Database connection pooling

---

### 3. **Data Layer (Persistence Tier)**

**Technology Stack:**
- MySQL 5.7+ - Relational database
- mysql2/promise - Promise-based MySQL driver

**Database Tables:**

**Users Table**
```
- id (INT, PK, Auto-increment)
- phone (VARCHAR, Unique)
- email (VARCHAR, Unique)
- username (VARCHAR, Unique)
- password (VARCHAR, Hashed)
- created_at (TIMESTAMP)
```

**Tournaments Table**
```
- id (INT, PK, Auto-increment)
- name (VARCHAR)
- game (VARCHAR)
- date_time (DATETIME)
- max_participants (INT)
- entry_fee (DECIMAL)
- description (TEXT)
- first_place (DECIMAL)
- second_place (DECIMAL)
- third_place (DECIMAL)
- man_of_match (DECIMAL)
- created_by (INT, FK -> users.id)
- created_at (TIMESTAMP)
```

---

## Data Flow Architecture

### Registration Flow
```
Frontend Form
    ↓
HTML Form Submission
    ↓
JavaScript: POST /api/auth/register
    ↓
Express Route Handler
    ↓
Authentication Controller
    ↓
User Model: validate & hash password
    ↓
Database Insert
    ↓
Response: User ID + Success Message
    ↓
Frontend: Redirect to Login
```

### Login & Authentication Flow
```
Frontend Login Form
    ↓
JavaScript: POST /api/auth/login
    ↓
Authentication Controller
    ↓
User Model: Find user & verify password
    ↓
Generate JWT Token
    ↓
Response: Token + User Data
    ↓
Frontend: Store in localStorage
    ↓
Include in subsequent API requests
    ↓
Middleware: Verify token on protected routes
```

### Tournament Creation Flow
```
Frontend Form (Protected)
    ↓
JavaScript: POST /api/tournaments (with JWT token)
    ↓
Middleware: Validate JWT
    ↓
Tournament Controller
    ↓
Tournament Model: Insert with creator ID
    ↓
Database Insert
    ↓
Response: Tournament ID + Confirmation
    ↓
Frontend: Update UI, Show Success Message
```

---

## Security Architecture

### Authentication
- **Method:** JWT (JSON Web Tokens)
- **Storage:** Browser localStorage
- **Transmission:** Authorization header (`Bearer <token>`)
- **Expiration:** 24 hours (configurable)

### Password Security
- **Algorithm:** bcryptjs with salt rounds: 10
- **Storage:** Never stored in plain text
- **Comparison:** Secure hashing comparison

### Input Validation
- Frontend: Client-side validation (UX)
- Backend: Server-side validation (Security)
- Parameterized Queries: Prevent SQL injection

### CORS Configuration
- Cross-origin requests enabled
- Frontend can communicate with backend API

---

## Communication Patterns

### Frontend to Backend
```
Fetch API → HTTP/REST → JSON Payload
    ↓
Headers: Authorization (JWT Token)
Headers: Content-Type (application/json)
    ↓
URL: http://localhost:5000/api/*
Methods: GET, POST, PUT, DELETE
```

### Backend to Database
```
Models → Promise-based Queries
    ↓
mysql2/promise Driver
    ↓
Connection Pool
    ↓
Parameterized Queries
    ↓
Async/Await Pattern
```

---

## Deployment Architecture

### Current Setup
- **Frontend:** Static files served by Express
- **Backend:** Node.js application (port 5000)
- **Database:** MySQL (local or remote)
- **Environment:** XAMPP/Local development

### Production Deployment Options

1. **Containerized (Docker)**
   - Separate containers for frontend, backend, database
   - Docker Compose for orchestration

2. **Cloud (Heroku, AWS, Azure)**
   - Backend on Heroku/EC2/App Service
   - Database on RDS/Cloud SQL
   - Frontend on S3/Azure Blob Storage

3. **Traditional Hosting**
   - VPS with Node.js and MySQL installed
   - Reverse proxy (nginx) for load balancing
   - PM2 for process management

---

## Technology Stack Summary

| Layer | Component | Technology | Version |
|-------|-----------|-----------|---------|
| **Frontend** | Markup | HTML5 | 5 |
| **Frontend** | Styling | CSS3 | 3 |
| **Frontend** | Logic | JavaScript | ES6+ |
| **Frontend** | HTTP Client | Fetch API | Built-in |
| **Backend** | Runtime | Node.js | 14+ |
| **Backend** | Framework | Express.js | 4.18.2 |
| **Backend** | Authentication | JWT | 9.0.0 |
| **Backend** | Hashing | bcryptjs | 2.4.3 |
| **Backend** | CORS | cors | 2.8.5 |
| **Backend** | Parser | body-parser | 1.20.2 |
| **Backend** | Dev Tool | nodemon | 3.0.1 |
| **Database** | DBMS | MySQL | 5.7+ |
| **Database** | Driver | mysql2 | 3.6.0 |
| **Utilities** | Config | dotenv | 16.3.1 |

---

## Key Design Patterns

### 1. **MVC Pattern**
- Models handle data access
- Controllers handle business logic
- Views are frontend HTML templates

### 2. **Repository Pattern**
- Models act as repositories
- Encapsulate database queries
- Provide clean API for controllers

### 3. **Middleware Pattern**
- Authentication middleware
- Error handling middleware
- Request processing pipeline

### 4. **Separation of Concerns**
- Database logic isolated in models
- Business logic in controllers
- Presentation logic in frontend

### 5. **Promise-Based Async/Await**
- Non-blocking operations
- Better error handling
- Cleaner code readability

---

## Scalability Considerations

### Current Limitations
- Single backend server (no load balancing)
- Direct database connection (no caching)
- No session management (localStorage-based)
- No API versioning

### Scalability Improvements
1. **Horizontal Scaling**
   - Multiple backend instances
   - Load balancer (nginx, HAProxy)
   - Session management (Redis)

2. **Vertical Scaling**
   - Increase server resources
   - Database optimization
   - Query indexing

3. **Caching**
   - Redis for frequently accessed data
   - Browser caching for static assets
   - API response caching

4. **Database**
   - Read replicas for reporting
   - Connection pooling optimization
   - Query optimization and indexing

---

## Workflow Summary

```
1. User visits application
   ↓
2. Frontend loads (HTML/CSS/JS)
   ↓
3. User interacts with UI
   ↓
4. JavaScript prepares API request with data
   ↓
5. Send HTTP request to Express backend
   ↓
6. Backend validates request & authenticates
   ↓
7. Controller processes business logic
   ↓
8. Model performs database operation
   ↓
9. Database returns result
   ↓
10. Backend sends response to frontend
   ↓
11. JavaScript updates UI with response
   ↓
12. User sees updated content
```

---

## Project Structure

```
gaming-ghar/
├── Frontend Files
│   ├── index.html
│   ├── dashboard.html
│   ├── reg.html
│   ├── create-tournament.html
│   ├── homepage.css
│   └── Other HTML files
│
├── Backend Directory
│   ├── server.js (Entry point)
│   ├── package.json (Dependencies)
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── tournaments.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── tournamentController.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Tournament.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── migrations/
│   │   └── add_tournament_participants.sql
│   │
│   ├── database.sql (Schema)
│   └── init-db.js (Setup script)
│
├── Documentation
│   ├── DOCUMENTATION.md
│   ├── DFD_DIAGRAMS.md
│   └── PROFILE_FEATURE.md
│
└── Configuration Files
    ├── package.json
    └── .env
```

---

## Conclusion

Gaming Ghar follows a **Three-Tier Architecture** with clear separation between:
- **Presentation Layer:** Frontend UI (HTML/CSS/JS)
- **Business Logic Layer:** Backend API (Node.js/Express)
- **Data Layer:** MySQL Database

The architecture is built on proven design patterns (MVC, Repository, Middleware) and uses industry-standard technologies, making it maintainable, scalable, and suitable for further development.

---

**Architecture Document Created:** December 2, 2025
**Version:** 1.0
