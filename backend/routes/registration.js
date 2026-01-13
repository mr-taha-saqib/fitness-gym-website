const express = require('express');
const router = express.Router();
const { registrationDB } = require('../database');
const validator = require('validator');
const bcrypt = require('bcryptjs');

// POST - Register new member
router.post('/', async (req, res) => {
    try {
        const { fullName, email, phone, membershipPlan, password } = req.body;

        // Validation
        if (!fullName || !email || !phone || !membershipPlan || !password) {
            return res.status(400).json({
                success: false,
                error: 'Please fill in all required fields'
            });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Please provide a valid email address'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 6 characters long'
            });
        }

        const validPlans = ['Class drop-in', '6 Month unlimited', '12 Month unlimited'];
        if (!validPlans.includes(membershipPlan)) {
            return res.status(400).json({
                success: false,
                error: 'Please select a valid membership plan'
            });
        }

        // Check if email already exists
        const existingUser = registrationDB.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                error: 'Email already registered. Please use a different email or login.'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new registration
        const newRegistration = registrationDB.create({
            fullName,
            email: email.toLowerCase(),
            phone,
            membershipPlan,
            password: hashedPassword
        });

        // Get plan price
        const planPrices = {
            'Class drop-in': '$39.0',
            '6 Month unlimited': '$59.0',
            '12 Month unlimited': '$99.0'
        };

        res.status(201).json({
            success: true,
            message: 'Registration successful! Welcome to GymLife!',
            data: {
                id: newRegistration.id,
                fullName: newRegistration.fullName,
                email: newRegistration.email,
                membershipPlan: newRegistration.membershipPlan,
                price: planPrices[newRegistration.membershipPlan]
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Registration failed. Please try again.'
        });
    }
});

// POST - Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Please provide email and password'
            });
        }

        // Find user
        const user = registrationDB.findByEmail(email);
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password'
            });
        }

        // Check if account is active
        if (user.is_active !== 1) {
            return res.status(403).json({
                success: false,
                error: 'Your account has been deactivated. Please contact support.'
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                error: 'Invalid email or password'
            });
        }

        res.json({
            success: true,
            message: 'Login successful!',
            data: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                membershipPlan: user.membership_plan,
                registeredAt: user.registered_at
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            error: 'Login failed. Please try again.'
        });
    }
});

// GET - Retrieve all registrations (for admin)
router.get('/', async (req, res) => {
    try {
        const registrations = registrationDB.findAll();

        res.json({
            success: true,
            count: registrations.length,
            data: registrations
        });
    } catch (error) {
        console.error('Get registrations error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve registrations'
        });
    }
});

// GET - Get single registration by ID
router.get('/:id', async (req, res) => {
    try {
        const registration = registrationDB.findById(req.params.id);

        if (!registration) {
            return res.status(404).json({
                success: false,
                error: 'Registration not found'
            });
        }

        // Remove password from response
        delete registration.password;

        res.json({
            success: true,
            data: registration
        });
    } catch (error) {
        console.error('Get registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve registration'
        });
    }
});

// PUT - Update registration
router.put('/:id', async (req, res) => {
    try {
        const { fullName, phone, membershipPlan, isActive } = req.body;

        const updateData = {};
        if (fullName) updateData.fullName = fullName;
        if (phone) updateData.phone = phone;
        if (membershipPlan) updateData.membershipPlan = membershipPlan;
        if (typeof isActive !== 'undefined') updateData.isActive = isActive;

        const registration = registrationDB.update(req.params.id, updateData);

        if (!registration) {
            return res.status(404).json({
                success: false,
                error: 'Registration not found'
            });
        }

        // Remove password from response
        delete registration.password;

        res.json({
            success: true,
            message: 'Registration updated successfully',
            data: registration
        });
    } catch (error) {
        console.error('Update registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to update registration'
        });
    }
});

// DELETE - Delete registration
router.delete('/:id', async (req, res) => {
    try {
        const registration = registrationDB.findById(req.params.id);

        if (!registration) {
            return res.status(404).json({
                success: false,
                error: 'Registration not found'
            });
        }

        registrationDB.delete(req.params.id);

        res.json({
            success: true,
            message: 'Registration deleted successfully'
        });
    } catch (error) {
        console.error('Delete registration error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete registration'
        });
    }
});

// GET - Get registration statistics
router.get('/admin/stats', async (req, res) => {
    try {
        const stats = registrationDB.getStats();

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve statistics'
        });
    }
});

module.exports = router;
