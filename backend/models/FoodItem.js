const mongoose = require('mongoose');

const FoodItemSchema = new mongoose.Schema({
    restaurant: {
        type: mongoose.Schema.ObjectId,
        ref: 'Restaurant',
        required: true
    },
    name: {
        type: String,
        required: [true, 'Please add a food name'],
        trim: true
    },
    image: {
        type: String,
        default: 'no-food.jpg'
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('FoodItem', FoodItemSchema);
