# GymLife Backend API

This is the backend API for the GymLife fitness website, built with Node.js, Express, and SQLite.

## Features

- Contact form submission and management
- BMI calculator with personalized recommendations
- User registration and authentication
- RESTful API endpoints
- SQLite database (no external database setup required)

## Prerequisites

Before running the backend, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)

## Installation Steps

### 1. Install Node.js Dependencies

Open a terminal in the `backend` directory and run:

```bash
npm install
```

This will install all required packages:
- express (web framework)
- sql.js (SQLite in pure JavaScript)
- cors (Cross-Origin Resource Sharing)
- body-parser (request body parsing)
- dotenv (environment variables)
- bcryptjs (password hashing)
- validator (input validation)
- nodemon (auto-restart during development)

### 2. Start the Backend Server

From the `backend` directory, run:

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

You should see:
```
Server is running on http://localhost:3000
API is available at http://localhost:3000/api
SQLite Database initialized successfully
```

## API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions (admin)
- `GET /api/contact/:id` - Get single contact by ID
- `DELETE /api/contact/:id` - Delete contact

### BMI Calculator
- `POST /api/bmi/calculate` - Calculate BMI
- `GET /api/bmi` - Get all BMI records
- `GET /api/bmi/stats` - Get BMI statistics

### Registration
- `POST /api/registration` - Register new member
- `POST /api/registration/login` - Login
- `GET /api/registration` - Get all registrations (admin)
- `GET /api/registration/:id` - Get single registration
- `PUT /api/registration/:id` - Update registration
- `DELETE /api/registration/:id` - Delete registration
- `GET /api/registration/admin/stats` - Get membership statistics

## Testing the API

You can test the API using:

1. **Browser** - Visit http://localhost:3000/api
2. **Postman** - Import the endpoints and test
3. **Frontend** - The website forms will automatically connect to the API

## Frontend Integration

The frontend is already configured to connect to the backend. Make sure:

1. Backend server is running on port 3000
2. Open the website (index.html) in a browser
3. Forms will automatically submit to the API

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:
- Change the PORT in `.env` file
- Update API_BASE_URL in `js/api.js` to match

### CORS Errors

The backend is configured to allow all origins. If you still see CORS errors:
- Make sure the backend server is running
- Check browser console for specific error messages

## Database Structure

### Tables

1. **contacts** - Contact form submissions
   - id, name, email, website, message, createdAt

2. **bmis** - BMI calculations
   - id, height, weight, age, sex, bmiValue, category, createdAt

3. **registrations** - User registrations
   - id, fullName, email, phone, membershipPlan, password (hashed), registeredAt, isActive

## Security Features

- Password hashing with bcryptjs
- Input validation with validator
- SQL injection prevention with parameterized queries
- Error handling middleware

## Development

To modify the backend:

1. Edit files in `backend/` directory
2. Models are in `backend/models/`
3. Routes are in `backend/routes/`
4. Main server file is `backend/server.js`
5. Database configuration in `backend/database.js`

The server will auto-restart if you're using `npm run dev`.
