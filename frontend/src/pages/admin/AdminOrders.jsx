import { useState, useEffect } from 'react';
import api from '../../services/api';
import { ShoppingBag, Check, X, Truck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await api.get('/orders/admin');
            setOrders(res.data.data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            toast.success(`Order ${status}`);
            fetchOrders();
        } catch (err) {
            toast.error('Failed to update');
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
        <div className="container mx-auto px-4 py-10">
            <h1 className="text-3xl font-extrabold text-secondary mb-10 flex items-center gap-3">
                <ShoppingBag className="text-primary" /> Active Orders
            </h1>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Customer</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Items</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Total</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Status</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.map(order => (
                            <tr key={order._id}>
                                <td className="px-6 py-4 text-sm">
                                    <p className="font-bold text-secondary">{order.user?.name || 'Unknown Customer'}</p>
                                    <p className="text-xs text-secondary-light">{order.deliveryAddress}</p>
                                </td>
                                <td className="px-6 py-4 text-xs font-medium text-secondary-light">
                                    {order.items?.map(i => `${i.name} x${i.quantity}`).join(', ') || 'No items'}
                                </td>
                                <td className="px-6 py-4 font-bold text-primary">₹{order.totalAmount}</td>
                                <td className="px-6 py-4 text-xs">
                                    <span className={`px-3 py-1 font-bold rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                            order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                order.status === 'Preparing' ? 'bg-purple-100 text-purple-700' :
                                                    order.status === 'Out for Delivery' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-2">
                                        <button onClick={() => updateStatus(order._id, 'Preparing')} className="p-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors" title="Start Preparing"><X size={16} className="rotate-45" /></button>
                                        <button onClick={() => updateStatus(order._id, 'Out for Delivery')} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors" title="Send for Delivery"><Truck size={16} /></button>
                                        <button onClick={() => updateStatus(order._id, 'Delivered')} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors" title="Mark Delivered"><Check size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {orders.length === 0 && (
                    <div className="text-center py-20 text-secondary-light italic">
                        No orders recorded yet.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
