const Restaurant = require('../models/Restaurant');


exports.getRestaurants = async (req, res, next) => {
    try {
        const restaurants = await Restaurant.find();
        res.status(200).json({ success: true, count: restaurants.length, data: restaurants });
    } catch (err) {
        next(err);
    }
};


exports.getRestaurant = async (req, res, next) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ success: false, error: 'Restaurant not found' });
        }
        res.status(200).json({ success: true, data: restaurant });
    } catch (err) {
        next(err);
    }
};


exports.createRestaurant = async (req, res, next) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }
        const restaurant = await Restaurant.create(req.body);
        res.status(201).json({ success: true, data: restaurant });
    } catch (err) {
        next(err);
    }
};


exports.updateRestaurant = async (req, res, next) => {
    try {
        if (req.file) {
            req.body.image = req.file.path;
        }
        let restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ success: false, error: 'Restaurant not found' });
        }
        restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: restaurant });
    } catch (err) {
        next(err);
    }
};


exports.deleteRestaurant = async (req, res, next) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (!restaurant) {
            return res.status(404).json({ success: false, error: 'Restaurant not found' });
        }
        await restaurant.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
};
