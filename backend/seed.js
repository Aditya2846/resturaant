const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Restaurant = require('./models/Restaurant');
const FoodItem = require('./models/FoodItem');
const User = require('./models/User');

dotenv.config();

const restaurants = [
    {
        name: 'The Grand Phagwara',
        description: 'Authentic Punjabi cuisine with a modern twist. Experience the rich flavors of North India in a premium Punjabi setting.',
        address: 'G.T. Road, Phagwara, Punjab 144401',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Wok & Fire',
        description: 'Premium Chinese and Pan-Asian delicacies. From spicy Szechuan to savory Dim Sums, we bring the best of the East.',
        address: 'Model Town, Phagwara, Punjab 144401',
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'Little Italy',
        description: 'Wood-fired pizzas and handcrafted pastas. Experience the romantic flavors of Italy right here in Phagwara.',
        address: 'Hoshiarpur Road, Phagwara, Punjab 144401',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800'
    },
    {
        name: 'The Sweet Tooth',
        description: 'Gourmet desserts, exotic cakes, and handcrafted chocolates. Every bite is a celebration of sugar and spice.',
        address: 'Central Town, Phagwara, Punjab 144401',
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800'
    }
];

const foodPairs = [
    // Punjabi
    { name: 'Paneer Tikka', price: 250, category: 'Punjabi', restaurant: 'The Grand Phagwara', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=400' },
    { name: 'Butter Chicken', price: 350, category: 'Punjabi', restaurant: 'The Grand Phagwara', image: 'https://images.unsplash.com/photo-1603894584113-f938f32a76f2?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dal Makhani', price: 200, category: 'Punjabi', restaurant: 'The Grand Phagwara', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400' },
    
    // Chinese
    { name: 'Schezwan Noodles', price: 180, category: 'Chinese', restaurant: 'Wok & Fire', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400' },
    { name: 'Kung Pao Chicken', price: 280, category: 'Chinese', restaurant: 'Wok & Fire', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=400' },
    { name: 'Dim Sum Platter', price: 220, category: 'Chinese', restaurant: 'Wok & Fire', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&q=80&w=400' },

    // Italian
    { name: 'Margherita Pizza', price: 299, category: 'Italian', restaurant: 'Little Italy', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=400' },
    { name: 'Pesto Pasta', price: 249, category: 'Italian', restaurant: 'Little Italy', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=400' },
    { name: 'Tiramisu', price: 180, category: 'Italian', restaurant: 'Little Italy', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400' },

    // Desserts
    { name: 'Chocolate Lava Cake', price: 150, category: 'Sweets', restaurant: 'The Sweet Tooth', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62ffff51?auto=format&fit=crop&q=80&w=400' },
    { name: 'Macaron Box', price: 320, category: 'Sweets', restaurant: 'The Sweet Tooth', image: 'https://images.unsplash.com/photo-1551024559-d69bcf67d8d1?auto=format&fit=crop&q=80&w=400' },
    { name: 'Red Velvet Pastry', price: 120, category: 'Sweets', restaurant: 'The Sweet Tooth', image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&q=80&w=400' }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB for seeding...');

        // Clear existing
        await Restaurant.deleteMany();
        await FoodItem.deleteMany();
        await User.deleteMany();

        // Create Admin
        await User.create({
            name: 'Admin Aditya',
            email: 'singhaditya2448@gmail.com',
            password: '123456',
            role: 'admin'
        });
        console.log('Created Admin User: singhaditya2448@gmail.com / 123456');

        const createdRestaurants = {};

        for (const resData of restaurants) {
            const restaurant = await Restaurant.create(resData);
            createdRestaurants[restaurant.name] = restaurant._id;
            console.log(`Created Restaurant: ${restaurant.name}`);
        }

        for (const food of foodPairs) {
            await FoodItem.create({
                name: food.name,
                price: food.price,
                category: food.category,
                image: food.image,
                restaurant: createdRestaurants[food.restaurant]
            });
            console.log(`Added ${food.name} to ${food.restaurant}`);
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
