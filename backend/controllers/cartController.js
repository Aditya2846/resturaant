const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');


exports.addToCart = async (req, res, next) => {
    try {
        const { foodId, quantity } = req.body;
        const userId = req.user.id;

        const foodItem = await FoodItem.findById(foodId);
        if (!foodItem) {
            return res.status(404).json({ success: false, error: 'Food item not found' });
        }

        let cart = await Cart.findOne({ user: userId });

        if (!cart) {
            cart = await Cart.create({
                user: userId,
                items: [{ foodItem: foodId, quantity }],
                totalAmount: foodItem.price * quantity
            });
        } else {
            const itemIndex = cart.items.findIndex(item => item.foodItem.toString() === foodId);

            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ foodItem: foodId, quantity });
            }

            let total = 0;
            for (const item of cart.items) {
                const food = await FoodItem.findById(item.foodItem);
                total += food.price * item.quantity;
            }
            cart.totalAmount = total;
            await cart.save();
        }

        await cart.populate('items.foodItem');
        res.status(200).json({ success: true, data: cart });
    } catch (err) {
        next(err);
    }
};


exports.getCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate('items.foodItem');
        if (!cart) {
            return res.status(200).json({ success: true, data: { items: [], totalAmount: 0 } });
        }
        res.status(200).json({ success: true, data: cart });
    } catch (err) {
        next(err);
    }
};


exports.removeFromCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id });
        if (!cart) {
            return res.status(404).json({ success: false, error: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.foodItem.toString() !== req.params.foodId);

        let total = 0;
        for (const item of cart.items) {
            const food = await FoodItem.findById(item.foodItem);
            total += food.price * item.quantity;
        }
        cart.totalAmount = total;
        await cart.save();
        await cart.populate('items.foodItem');

        res.status(200).json({ success: true, data: cart });
    } catch (err) {
        next(err);
    }
};
