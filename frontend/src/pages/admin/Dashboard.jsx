import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { LayoutDashboard, Utensils, ShoppingBag, Users, Plus, ArrowRight } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        restaurants: 0,
        orders: 0,
        users: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [resRes, orderRes] = await Promise.all([
                    api.get('/restaurants'),
                    api.get('/orders/admin')
                ]);
                setStats({
                    restaurants: resRes.data.count,
                    orders: orderRes.data.count,
                    users: 5 // Mock for now
                });
            } catch (err) {
                console.error('Error fetching stats', err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Total Restaurants', value: stats.restaurants, icon: <Utensils className="text-blue-500" />, link: '/admin/restaurants', color: 'bg-blue-50' },
        { title: 'Total Orders', value: stats.orders, icon: <ShoppingBag className="text-green-500" />, link: '/admin/orders', color: 'bg-green-50' },
        { title: 'Customers', value: stats.users, icon: <Users className="text-purple-500" />, link: '#', color: 'bg-purple-50' },
    ];

    return (
        <div className="container mx-auto px-4 py-10">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-extrabold text-secondary flex items-center gap-3">
                    <LayoutDashboard className="text-primary" /> Admin Overview
                </h1>
                <Link to="/admin/restaurants" className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Manage Restaurants
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cards.map((card, idx) => (
                    <div key={idx} className={`p-8 rounded-3xl ${card.color} border border-white shadow-sm`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white rounded-2xl shadow-sm">
                                {card.icon}
                            </div>
                            <span className="text-4xl font-black text-secondary">{card.value}</span>
                        </div>
                        <h3 className="text-secondary-light font-bold mb-6">{card.title}</h3>
                        <Link to={card.link} className="flex items-center gap-2 text-sm font-bold text-secondary hover:text-primary transition-colors">
                            View Details <ArrowRight size={16} />
                        </Link>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <Link to="/admin/restaurants" className="px-6 py-3 bg-gray-50 rounded-xl font-bold hover:bg-gray-100 transition-colors">Add New Restaurant</Link>
                    <Link to="/admin/orders" className="px-6 py-3 bg-gray-50 rounded-xl font-bold hover:bg-gray-100 transition-colors">Process Pending Orders</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
