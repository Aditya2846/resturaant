import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Package, Clock, MapPin, ChevronRight } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/user');
                setOrders(res.data.data);
            } catch (err) {
                console.error('Error fetching orders', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            case 'Out for Delivery': return 'bg-blue-100 text-blue-700';
            case 'Preparing': return 'bg-purple-100 text-purple-700';
            default: return 'bg-yellow-100 text-yellow-700';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-4xl">
            <h1 className="text-3xl font-extrabold mb-10 flex items-center gap-3">
                <Package className="text-primary" />
                My Orders
            </h1>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                    <p className="text-secondary-light text-lg">You haven't placed any orders yet.</p>
                    <Link to="/" className="text-primary font-bold mt-4 inline-block hover:underline">Start ordering now</Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</p>
                                        <p className="text-sm font-mono text-secondary mt-1">#{order._id.slice(-8).toUpperCase()}</p>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold self-start ${getStatusColor(order.status)}`}>
                                        {order.status.toUpperCase()}
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm font-medium">
                                            <span className="text-secondary-light">{item.name} x {item.quantity}</span>
                                            <span className="text-secondary">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-dashed border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <div className="flex items-center gap-4 text-xs font-semibold text-secondary-light">
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} />
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {order.deliveryAddress.slice(0, 20)}...
                                        </div>
                                    </div>
                                    <div className="text-lg font-extrabold text-secondary">
                                        Total: <span className="text-primary">₹{order.totalAmount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
