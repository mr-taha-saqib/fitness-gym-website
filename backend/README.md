# GymLife Backend API

This is the backend API for the GymLife fitness website, built with Node.js, Express, and MongoDB.

## Features

- Contact form submission and management
- BMI calculator with personalized recommendations
- User registration and authentication
- RESTful API endpoints
- MongoDB database integration

## Prerequisites

Before running the backend, make sure you have the following installed:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)

## Installation Steps

### 1. Install Node.js Dependencies

Open a terminal in the `backend` directory and run:

```bash
npm install
```

This will install all required packages:
- express (web framework)
- mongoose (MongoDB ODM)
- cors (Cross-Origin Resource Sharing)
- body-parser (request body parsing)
- dotenv (environment variables)
- bcryptjs (password hashing)
- validator (input validation)
- nodemon (auto-restart during development)

### 2. Set Up MongoDB

#### Option A: Local MongoDB Installation

1. Install MongoDB Community Edition from the official website
2. Start MongoDB service:
   - **Windows**: MongoDB usually starts automatically as a service
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

3. Verify MongoDB is running:
   ```bash
   mongosh
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update the `.env` file with your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gymlife
   ```

### 3. Configure Environment Variables

The `.env` file is already created with default values:

```
MONGODB_URI=mongodb://localhost:27017/gymlife
PORT=3000
```

You can modify these values if needed.

### 4. Start the Backend Server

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
MongoDB Connected Successfully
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

### MongoDB Connection Error

If you see "MongoDB Connection Error":
- Make sure MongoDB is running
- Check the connection string in `.env`
- Verify firewall settings

### Port Already in Use

If port 3000 is already in use:
- Change the PORT in `.env` file
- Update API_BASE_URL in `js/api.js` to match

### CORS Errors

The backend is configured to allow all origins. If you still see CORS errors:
- Make sure the backend server is running
- Check browser console for specific error messages

## Database Structure

### Collections

1. **contacts** - Contact form submissions
   - name, email, website, message, createdAt

2. **bmis** - BMI calculations
   - height, weight, age, sex, bmiValue, category, createdAt

3. **registrations** - User registrations
   - fullName, email, phone, membershipPlan, password (hashed), registeredAt, isActive

## Security Features

- Password hashing with bcryptjs
- Input validation with validator
- MongoDB injection prevention
- Error handling middleware

## Development

To modify the backend:

1. Edit files in `backend/` directory
2. Models are in `backend/models/`
3. Routes are in `backend/routes/`
4. Main server file is `backend/server.js`

The server will auto-restart if you're using `npm run dev`.

## Production Deployment

For production deployment:

1. Set environment variables properly
2. Use a production MongoDB instance
3. Enable authentication and authorization
4. Use HTTPS
5. Implement rate limiting
6. Add proper logging

## Support

If you encounter any issues:
1. Check MongoDB is running
2. Verify all dependencies are installed
3. Check the console for error messages
4. Ensure the correct port is being used
