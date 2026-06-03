const FoodItem = require('../models/FoodItem');


exports.getFoods = async (req, res, next) => {
    try {
        const foods = await FoodItem.find({ restaurant: req.params.restaurantId });
        res.status(200).json({ success: true, count: foods.length, data: foods });
    } catch (err) {
        next(err);
    }
};

exports.createFood = async (req, res, next) => {
    try {
        req.body.restaurant = req.params.restaurantId;
        if (req.file) {
            req.body.image = req.file.path;
        }
        const food = await FoodItem.create(req.body);
        res.status(201).json({ success: true, data: food });
    } catch (err) {
        next(err);
    }
};


exports.updateFood = async (req, res, next) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }
        let food = await FoodItem.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, error: 'Food item not found' });
        }
        food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: food });
    } catch (err) {
        next(err);
    }
};


exports.deleteFood = async (req, res, next) => {
    try {
        const food = await FoodItem.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, error: 'Food item not found' });
        }
        await food.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};
