# Gaming Ghar - Project Documentation

## Project Overview

Gaming Ghar is a comprehensive tournament management platform designed for organizing and managing gaming tournaments. It provides users with the ability to create tournaments, register as participants, and manage tournament logistics through an intuitive user interface.

---

## Table of Contents

1. What is Gaming Ghar?
2. Key Features
3. Project Structure Overview
4. Technology Used
5. Installation and Setup
6. Frontend Pages
7. Backend System
8. Database Overview
9. API Endpoints
10. User Authentication
11. Development Guidelines
12. Deployment Guide
13. Troubleshooting

---

## What is Gaming Ghar?

Gaming Ghar is a web-based application that helps organize and manage gaming tournaments. Tournament organizers can create tournaments with custom prize pools, set participant limits, and manage the entire event lifecycle. Players can register, browse available tournaments, and participate in organized competitions.

---

## Key Features

- **User Registration and Login** - Secure account creation and authentication
- **Tournament Creation** - Organizers can create tournaments with detailed settings
- **Tournament Management** - View, edit, and delete tournaments easily
- **Prize Pool Management** - Set prizes for 1st place, 2nd place, 3rd place, and man of match
- **User Dashboard** - Personalized dashboard showing profile and created tournaments
- **Security** - Password encryption and JWT token-based authentication
- **Responsive Design** - Works on desktop and mobile devices

---

## Project Structure Overview

The project is organized into three main parts:

### Frontend
The user interface consists of HTML pages, CSS styling, and JavaScript for interactivity. Pages include landing page, registration, login, dashboard, tournament creation, and tournament management.

### Backend
The server-side logic built with Node.js and Express handles all API requests. It includes authentication controllers, tournament management, database configuration, and security middleware.

### Database
MySQL database stores all user accounts and tournament information with proper relationships and constraints.

---

## Technology Used

### Frontend
- HTML5 - Page structure and content
- CSS3 - Styling and responsive layout
- JavaScript - Interactive features and API communication

### Backend
- Node.js - JavaScript runtime environment
- Express.js - Web framework for API development
- MySQL2 - Database driver for MySQL connectivity
- JWT - Secure token-based authentication
- bcryptjs - Password encryption and hashing
- CORS - Cross-origin resource sharing
- dotenv - Environment variable management

### Database
- MySQL 5.7 or higher

---

## Installation and Setup

### Prerequisites
- Node.js and npm installed on your system
- MySQL server installed and running
- XAMPP or similar local development environment
- Basic command line knowledge

### Installation Steps

1. Navigate to the project directory
2. Install root level dependencies using npm
3. Navigate to the backend folder and install backend dependencies
4. Create a configuration file with database credentials
5. Run the database initialization script
6. Start the development server

### Accessing the Application

The application runs on localhost port 5000. Access it through your web browser. The frontend pages are served directly from the server.

---

## Frontend Pages

### index.html
The main landing page serves as the entry point with navigation to all major sections.

### homepage.html
Displays all available tournaments and featured games. Shows tournament cards with basic information.

### reg.html
User registration page with form for creating new accounts. Requires phone number, email, username, and password.

### dashboard.html
Personal user dashboard showing profile information and list of tournaments created by the logged-in user.

### create-tournament.html
Form page for creating new tournaments. Allows setting tournament name, game type, date/time, participant limits, entry fees, and prize amounts.

### tournament-management.html
Interface for viewing all tournaments and managing them. Provides options to edit and delete tournaments.

### tournament-crud.html
Additional tournament management operations with full Create, Read, Update, Delete functionality.

### form.html
Reusable form template used for various input operations throughout the application.

### homepage.css
Main stylesheet containing all styling for layout, colors, typography, and responsive design.

---

## Backend System

### Server Architecture
The Express server handles client requests, serves static files, manages routes, and processes business logic. It includes middleware for security, error handling, and request processing.

### Authentication System
Handles user registration and login processes. Passwords are encrypted before storage. Users receive secure JWT tokens for protected operations.

### Tournament Management
Manages all tournament-related operations including creation, updates, deletion, and retrieval. Tracks tournament details and creator information.

### Database Connection
Establishes secure connection to MySQL database using credentials from environment variables. Supports connection pooling for better performance.

### Middleware
Provides JWT authentication validation for protected routes and error handling across the application.

---

## Database Overview

### Users Table
Stores user account information including unique identifiers, contact information, username, and encrypted password.

### Tournaments Table
Stores tournament details including name, game type, date and time, participant limits, entry fees, prize distributions, and creator information.

### Relationships
Each tournament is linked to a user through a foreign key relationship ensuring data integrity and cascading deletions.

---

## API Endpoints

### Authentication Endpoints
- Register new user account
- Login with email and password
- Retrieve user profile information (requires authentication)

### Tournament Endpoints
- View all tournaments
- View specific tournament details
- Create new tournament (requires authentication)
- Update tournament information (requires authentication)
- Delete tournament (requires authentication)
- Retrieve user's own tournaments (requires authentication)

All API requests and responses use JSON format.

---

## User Authentication

### How It Works
Users create accounts with phone number, email, username, and password. The password is immediately encrypted and never stored in plain text. When logging in, the system verifies the credentials and issues a secure JWT token. This token must be included in subsequent requests for protected operations.

### Security Features
- Passwords encrypted using bcryptjs
- JWT tokens automatically expire after 24 hours
- All protected endpoints validate tokens before processing
- Invalid tokens result in access denial
- Tokens prevent unauthorized access to user data

### Token Usage
Tokens are stored in the browser's local storage and sent with API requests in the Authorization header for authentication.

---

## Development Guidelines

### Code Organization
The project follows the Model-View-Controller (MVC) pattern. Models handle data access, controllers process requests and business logic, and views are the HTML interface.

### File Structure Best Practices
- Database operations are kept in model files
- Business logic is in controller files
- Routes are organized by feature
- Configuration is externalized to environment files

### Error Handling
Proper error messages are provided to users. The system handles database errors, validation failures, and network issues gracefully.

### Testing
The application should be tested for authentication flow, form validation, database operations, and API endpoint responses.

---

## Deployment Guide

### Pre-Deployment Steps
- Update configuration files with production credentials
- Set strong, secure secret keys
- Verify all database connections work correctly
- Test all API endpoints thoroughly
- Ensure SSL certificates are configured for HTTPS
- Set up database backup procedures

### Deployment Options

**Heroku**
Simple deployment with environment variable configuration in the platform dashboard.

**AWS or Azure**
More control with EC2 or App Service instances. Requires Node.js installation and process management.

**Traditional Hosting**
Install Node.js on the server and use process management tools to keep the application running.

### Production Configuration
Update environment variables with production database credentials and strong secret keys. Enable HTTPS for all communications.

### Performance Optimization
- Enable database indexing on frequently queried fields
- Implement caching strategies
- Compress static assets
- Use CDN for serving static files
- Enable gzip compression for responses

---

## Troubleshooting

### Common Issues

**Database Connection Error**
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database is created
- Check network connectivity

**JWT Authentication Failed**
- Verify token format (Bearer <token>)
- Check token expiration
- Confirm JWT_SECRET matches
- Clear browser cache and localStorage

**CORS Errors**
- Verify CORS is enabled in server.js
- Check frontend origin URL
- Ensure credentials are passed correctly
- Test with Postman


**Port Already in Use**
- Change PORT in `.env`
- Kill process on port 5000: `netstat -ano | findstr :5000`
- Use different port number

### Debug Mode

Enable detailed logging:
```javascript
// In server.js
const debug = process.env.DEBUG === 'true';
if (debug) {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`, req.body);
    next();
  });
}
```

---

## Project Contacts & Support

---

## Troubleshooting

### Database Connection Issues
**Problem:** Cannot connect to database
**Solutions:**
- Verify MySQL server is running
- Check database credentials in configuration file
- Ensure database exists
- Verify network connectivity

### Authentication Problems
**Problem:** Cannot login or token issues
**Solutions:**
- Verify correct email and password
- Clear browser cache and stored tokens
- Check token expiration
- Verify authentication configuration

### Server Issues
**Problem:** Server won't start
**Solutions:**
- Check port 5000 is available
- Verify Node.js installation
- Ensure all dependencies are installed
- Check for syntax errors in configuration

### API Errors
**Problem:** API requests failing
**Solutions:**
- Verify request format is correct
- Check authentication token is provided
- Review error messages for details
- Test with API client tools

---

## Support Information

- **Project Name:** Gaming Ghar
- **Version:** 1.0.0
- **Repository:** sanam-exe/ghar
- **License:** ISC

---

