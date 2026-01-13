const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initDatabase } = require('./database');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('../')); // Serve static files from parent directory

// Initialize SQLite Database
initDatabase()
    .then(() => {
        console.log('SQLite Database Connected Successfully');
    })
    .catch(err => {
        console.error('SQLite Database Connection Error:', err);
        process.exit(1);
    });

// Import Routes
const contactRoutes = require('./routes/contact');
const bmiRoutes = require('./routes/bmi');
const registrationRoutes = require('./routes/registration');

// Use Routes
app.use('/api/contact', contactRoutes);
app.use('/api/bmi', bmiRoutes);
app.use('/api/registration', registrationRoutes);

// Root endpoint
app.get('/api', (req, res) => {
    res.json({
        message: 'GymLife API is running!',
        database: 'SQLite',
        version: '1.0.0'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API is available at http://localhost:${PORT}/api`);
    console.log('Using SQLite database (no external database server required)');
});
