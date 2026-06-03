import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Utensils, Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Image from '../../components/Image';

const ManageRestaurants = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '', address: '' });
    const [image, setImage] = useState(null);

    const fetchRestaurants = async () => {
        setLoading(true);
        try {
            const res = await api.get('/restaurants');
            setRestaurants(res.data.data);
        } catch (err) {
            toast.error('Failed to load restaurants');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('address', formData.address);
        if (image) data.append('image', image);

        try {
            await api.post('/restaurants', data);
            toast.success('Restaurant added');
            setShowForm(false);
            setFormData({ name: '', description: '', address: '' });
            fetchRestaurants();
        } catch (err) {
            toast.error('Failed to add restaurant');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/restaurants/${id}`);
            toast.success('Restaurant deleted');
            fetchRestaurants();
        } catch (err) {
            toast.error('Failed to delete');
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
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-3xl font-extrabold text-secondary flex items-center gap-3">
                    <Utensils className="text-primary" /> Manage Restaurants
                </h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary"
                >
                    {showForm ? 'Cancel' : 'Add New'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 mb-10 max-w-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text" placeholder="Restaurant Name" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        <textarea
                            placeholder="Description" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Address (Phagwara)" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })}
                        />
                        <input
                            type="file" onChange={e => setImage(e.target.files[0])}
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                        />
                        <button type="submit" className="w-full btn-primary py-3">SAVE RESTAURANT</button>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Restaurant</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Address</th>
                            <th className="px-6 py-4 text-sm font-bold text-secondary">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {restaurants.map(res => (
                            <tr key={res._id}>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <Image src={res.image} className="h-10 w-10 rounded-lg object-cover" alt="" />
                                        <span className="font-bold text-secondary">{res.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-secondary-light">{res.address}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <Link to={`/admin/restaurants/${res._id}/foods`} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg" title="Manage Menu">
                                            <Edit size={18} />
                                        </Link>
                                        <button onClick={() => handleDelete(res._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                                            <Trash2 size={18} />
                                        </button>
                                        <Link to={`/restaurant/${res._id}`} className="p-2 text-gray-400 hover:bg-gray-50 rounded-lg">
                                            <ExternalLink size={18} />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageRestaurants;
