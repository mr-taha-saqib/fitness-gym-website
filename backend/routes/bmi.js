const express = require('express');
const router = express.Router();
const { bmiDB } = require('../database');

// Function to calculate BMI
function calculateBMI(height, weight) {
    // height in cm, weight in kg
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10; // Round to 1 decimal place
}

// Function to get BMI category
function getBMICategory(bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi >= 18.5 && bmi <= 24.9) return 'Healthy';
    if (bmi >= 25.0 && bmi <= 29.9) return 'Overweight';
    return 'Obese';
}

// POST - Calculate BMI
router.post('/calculate', async (req, res) => {
    try {
        const { height, weight, age, sex } = req.body;

        // Validation
        if (!height || !weight || !age || !sex) {
            return res.status(400).json({
                success: false,
                error: 'Please fill in all fields (height, weight, age, sex)'
            });
        }

        const heightNum = parseFloat(height);
        const weightNum = parseFloat(weight);
        const ageNum = parseInt(age);

        // Validate numeric values
        if (isNaN(heightNum) || isNaN(weightNum) || isNaN(ageNum)) {
            return res.status(400).json({
                success: false,
                error: 'Please provide valid numeric values'
            });
        }

        // Validate ranges
        if (heightNum <= 0 || heightNum > 300) {
            return res.status(400).json({
                success: false,
                error: 'Height must be between 1 and 300 cm'
            });
        }

        if (weightNum <= 0 || weightNum > 500) {
            return res.status(400).json({
                success: false,
                error: 'Weight must be between 1 and 500 kg'
            });
        }

        if (ageNum < 1 || ageNum > 150) {
            return res.status(400).json({
                success: false,
                error: 'Age must be between 1 and 150 years'
            });
        }

        const sexLower = sex.toLowerCase();
        if (!['male', 'female', 'other'].includes(sexLower)) {
            return res.status(400).json({
                success: false,
                error: 'Sex must be male, female, or other'
            });
        }

        // Calculate BMI
        const bmiValue = calculateBMI(heightNum, weightNum);
        const category = getBMICategory(bmiValue);

        // Save to database
        const newBMI = bmiDB.create({
            height: heightNum,
            weight: weightNum,
            age: ageNum,
            sex: sexLower,
            bmiValue,
            category
        });

        res.status(201).json({
            success: true,
            message: 'BMI calculated successfully',
            data: {
                bmi: bmiValue,
                category: category,
                height: heightNum,
                weight: weightNum,
                age: ageNum,
                sex: sexLower,
                recommendations: getRecommendations(category)
            }
        });

    } catch (error) {
        console.error('BMI calculation error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to calculate BMI. Please try again.'
        });
    }
});

// Function to get recommendations based on BMI category
function getRecommendations(category) {
    const recommendations = {
        'Underweight': 'Consider increasing calorie intake and strength training to build muscle mass. Consult with a nutritionist.',
        'Healthy': 'Great job! Maintain your current lifestyle with regular exercise and balanced nutrition.',
        'Overweight': 'Consider a balanced diet and regular cardio exercises. Aim for gradual weight loss through healthy habits.',
        'Obese': 'We recommend consulting with a healthcare provider. Regular exercise and dietary changes can help improve your health.'
    };
    return recommendations[category] || '';
}

// GET - Retrieve all BMI records
router.get('/', async (req, res) => {
    try {
        const bmiRecords = bmiDB.findAll();
        res.json({
            success: true,
            count: bmiRecords.length,
            data: bmiRecords
        });
    } catch (error) {
        console.error('Get BMI records error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve BMI records'
        });
    }
});

// GET - Get BMI statistics
router.get('/stats', async (req, res) => {
    try {
        const stats = bmiDB.getStats();

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Get BMI stats error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve BMI statistics'
        });
    }
});

module.exports = router;
