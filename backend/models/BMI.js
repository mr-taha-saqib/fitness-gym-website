const mongoose = require('mongoose');

const bmiSchema = new mongoose.Schema({
    height: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    sex: {
        type: String,
        required: true,
        enum: ['male', 'female', 'other']
    },
    bmiValue: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Underweight', 'Healthy', 'Overweight', 'Obese']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('BMI', bmiSchema);
