# Frontend Integration Guide

## Setup

### 1. Install Axios (or use Fetch API)
```bash
npm install axios
```

### 2. Create API Service File

Create `src/services/api.js`:

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

## Implementation Examples

### Login (log.html)

```javascript
async function handleLogin() {
  const identifier = document.querySelector('input[placeholder="Phone number or Email"]').value;
  const password = document.querySelector('input[placeholder="Password"]').value;

  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });

    const data = await response.json();

    if (response.ok) {
      // Store token
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Redirect to homepage
      window.location.href = 'homepage.html';
    } else {
      alert(data.error || 'Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Login failed');
  }
}

// Update button
document.querySelector('.login-btn').addEventListener('click', handleLogin);
```

### Registration (reg.html)

```javascript
async function handleRegister(e) {
  e.preventDefault();

  const phone = document.querySelector('input[placeholder="Phone Number"]').value;
  const email = document.querySelector('input[placeholder="Email"]').value;
  const username = document.querySelector('input[placeholder="User Name"]').value;
  const password = document.querySelector('input[placeholder="Password"]').value;
  const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]').value;

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone, email, username, password, confirmPassword })
    });

    const data = await response.json();

    if (response.ok) {
      alert('Registration successful! Please login.');
      window.location.href = 'log.html';
    } else {
      alert(data.error || 'Registration failed');
    }
  } catch (error) {
    console.error('Registration error:', error);
    alert('Registration failed');
  }
}

document.querySelector('form').addEventListener('submit', handleRegister);
```

### Create Tournament (form.html)

```javascript
async function handleCreateTournament(e) {
  e.preventDefault();

  const token = localStorage.getItem('token');
  if (!token) {
    alert('Please login first');
    window.location.href = 'log.html';
    return;
  }

  const formData = {
    name: document.querySelector('input[placeholder*="Tournament Name"]').value,
    game: document.querySelector('input[placeholder*="Game"]').value,
    dateTime: document.querySelector('input[type="datetime-local"]').value,
    maxParticipants: parseInt(document.querySelector('input[type="number"]').value),
    entryFee: parseFloat(document.querySelector('input[placeholder*="Entry Fee"]').value),
    description: document.querySelector('textarea').value,
    firstPlace: parseFloat(document.querySelectorAll('input[type="text"]')[4].value) || 0,
    secondPlace: parseFloat(document.querySelectorAll('input[type="text"]')[5].value) || 0,
    thirdPlace: parseFloat(document.querySelectorAll('input[type="text"]')[6].value) || 0,
    manOfMatch: parseFloat(document.querySelectorAll('input[type="text"]')[7].value) || 0
  };

  try {
    const response = await fetch('http://localhost:5000/api/tournaments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();

    if (response.ok) {
      alert('Tournament created successfully!');
      window.location.href = 'homepage.html';
    } else {
      alert(data.error || 'Failed to create tournament');
    }
  } catch (error) {
    console.error('Create tournament error:', error);
    alert('Failed to create tournament');
  }
}

document.querySelector('form').addEventListener('submit', handleCreateTournament);
```

### Display Tournaments (homepage.html)

```javascript
async function loadTournaments() {
  try {
    const response = await fetch('http://localhost:5000/api/tournaments');
    const data = await response.json();

    if (response.ok) {
      displayTournaments(data.tournaments);
    } else {
      console.error('Failed to load tournaments');
    }
  } catch (error) {
    console.error('Load tournaments error:', error);
  }
}

function displayTournaments(tournaments) {
  const grid = document.querySelector('.grid');
  
  tournaments.forEach(tournament => {
    const tournamentCard = document.createElement('div');
    tournamentCard.className = 'item';
    tournamentCard.innerHTML = `
      <p class="time">${new Date(tournament.date_time).toLocaleDateString()}<br>${new Date(tournament.date_time).toLocaleTimeString()}</p>
      <div class="info">
        <h4>${tournament.name}</h4>
        <p>${tournament.game}</p>
        <p>Prize: $${tournament.first_place}</p>
        <a class="join-link" href="#">JOIN</a>
      </div>
    `;
    grid.appendChild(tournamentCard);
  });
}

// Load tournaments on page load
loadTournaments();
```

### Using Axios (Alternative)

```javascript
import api from './services/api';

// Login
async function login(identifier, password) {
  const response = await api.post('/auth/login', { identifier, password });
  localStorage.setItem('token', response.data.token);
  return response.data;
}

// Register
async function register(phone, email, username, password, confirmPassword) {
  const response = await api.post('/auth/register', {
    phone,
    email,
    username,
    password,
    confirmPassword
  });
  return response.data;
}

// Create Tournament
async function createTournament(tournamentData) {
  const response = await api.post('/tournaments', tournamentData);
  return response.data;
}

// Get All Tournaments
async function getTournaments() {
  const response = await api.get('/tournaments');
  return response.data.tournaments;
}

// Update Tournament
async function updateTournament(id, tournamentData) {
  const response = await api.put(`/tournaments/${id}`, tournamentData);
  return response.data;
}

// Delete Tournament
async function deleteTournament(id) {
  const response = await api.delete(`/tournaments/${id}`);
  return response.data;
}

// Get User's Tournaments
async function getMyTournaments() {
  const response = await api.get('/tournaments/creator/my-tournaments');
  return response.data.tournaments;
}
```

## CORS Configuration

The backend is already configured with CORS. If you're running frontend on a different port, make sure the backend allows it.

In `server.js`, CORS is enabled for all origins:
```javascript
app.use(cors());
```

For production, restrict CORS:
```javascript
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true
}));
```

## Token Storage

Tokens are stored in `localStorage`. For better security in production:
- Use HTTP-only cookies
- Implement token refresh mechanism
- Add CSRF protection

## Error Handling

All API responses follow this pattern:
```json
{
  "error": "Error message",
  "message": "Detailed error message"
}
```

Or on success:
```json
{
  "message": "Success message",
  "data": {}
}
```

Always check `response.ok` or status code before using the data.
