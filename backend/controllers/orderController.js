const Order = require('../models/Order');
const Cart = require('../models/Cart');
const FoodItem = require('../models/FoodItem');


exports.createOrder = async (req, res, next) => {
    try {
        const { deliveryAddress, paymentMethod } = req.body;
        const cart = await Cart.findOne({ user: req.user.id }).populate('items.foodItem');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ success: false, error: 'Cart is empty' });
        }

        const orderItems = cart.items.map(item => ({
            name: item.foodItem.name,
            price: item.foodItem.price,
            quantity: item.quantity,
            foodItem: item.foodItem._id
        }));

        const order = await Order.create({
            user: req.user.id,
            items: orderItems,
            totalAmount: cart.totalAmount,
            deliveryAddress,
            paymentMethod
        });

        await Cart.findOneAndUpdate({ user: req.user.id }, { items: [], totalAmount: 0 });

        res.status(201).json({ success: true, data: order });
    } catch (err) {
        next(err);
    }
};


exports.getUserOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort('-createdAt');
        res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (err) {
        next(err);
    }
};


exports.getAllOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort('-createdAt');

        const sanitizedOrders = orders.map(order => {
            if (!order.user) {
                console.warn(`Order ${order._id} has no associated user.`);
            }
            return order;
        });

        res.status(200).json({ success: true, count: sanitizedOrders.length, data: sanitizedOrders });
    } catch (err) {
        console.error('Error fetching admin orders:', err);
        next(err);
    }
};


exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }

        order.status = req.body.status;
        await order.save();

        res.status(200).json({ success: true, data: order });
    } catch (err) {
        next(err);
    }
};
