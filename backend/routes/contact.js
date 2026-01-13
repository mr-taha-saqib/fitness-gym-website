const express = require('express');
const router = express.Router();
const { contactDB } = require('../database');
const validator = require('validator');

// POST - Submit contact form
router.post('/', async (req, res) => {
    try {
        const { name, email, website, message } = req.body;

        // Validation
        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                error: 'Please fill in all required fields (name, email, message)'
            });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Please provide a valid email address'
            });
        }

        if (website && !validator.isURL(website, { require_protocol: false })) {
            return res.status(400).json({
                success: false,
                error: 'Please provide a valid website URL'
            });
        }

        // Create new contact entry
        const newContact = contactDB.create({
            name,
            email,
            website: website || '',
            message
        });

        res.status(201).json({
            success: true,
            message: 'Thank you for contacting us! We will get back to you soon.',
            data: {
                id: newContact.id,
                name: newContact.name,
                email: newContact.email
            }
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to submit contact form. Please try again.'
        });
    }
});

// GET - Retrieve all contacts (for admin)
router.get('/', async (req, res) => {
    try {
        const contacts = contactDB.findAll();
        res.json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        console.error('Get contacts error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve contacts'
        });
    }
});

// GET - Get single contact by ID
router.get('/:id', async (req, res) => {
    try {
        const contact = contactDB.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                error: 'Contact not found'
            });
        }

        res.json({
            success: true,
            data: contact
        });
    } catch (error) {
        console.error('Get contact error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve contact'
        });
    }
});

// DELETE - Delete contact by ID
router.delete('/:id', async (req, res) => {
    try {
        const contact = contactDB.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                error: 'Contact not found'
            });
        }

        contactDB.delete(req.params.id);

        res.json({
            success: true,
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        console.error('Delete contact error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to delete contact'
        });
    }
});

module.exports = router;
