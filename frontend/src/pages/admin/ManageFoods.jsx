import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Image from '../../components/Image';

const ManageFoods = () => {
    const { id: restaurantId } = useParams();
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', price: '', category: '' });
    const [image, setImage] = useState(null);

    const fetchFoods = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/foods/${restaurantId}`);
            setFoods(res.data.data);
        } catch (err) {
            toast.error('Failed to load menu');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, [restaurantId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('category', formData.category);
        if (image) data.append('image', image);

        try {
            await api.post(`/foods/${restaurantId}`, data);
            toast.success('Food added');
            setShowForm(false);
            setFormData({ name: '', price: '', category: '' });
            fetchFoods();
        } catch (err) {
            toast.error('Failed to add food');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this item?')) return;
        try {
            await api.delete(`/foods/${id}`);
            toast.success('Item removed');
            fetchFoods();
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
                <h1 className="text-3xl font-extrabold text-secondary">Manage Menu</h1>
                <button onClick={() => setShowForm(!showForm)} className="btn-primary">
                    {showForm ? 'Cancel' : 'Add Food Item'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 mb-10 max-w-2xl">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text" placeholder="Food Name" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            type="number" placeholder="Price (₹)" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Category (e.g. Pizza, Burger)" required
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                            value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}
                        />
                        <input
                            type="file" onChange={e => setImage(e.target.files[0])}
                            className="w-full p-3 bg-gray-50 border rounded-xl"
                        />
                        <button type="submit" className="w-full btn-primary py-3">ADD TO MENU</button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {foods.map(food => (
                    <div key={food._id} className="bg-white p-5 rounded-2xl flex items-center gap-4 border border-gray-100 shadow-sm relative group">
                        <Image src={food.image} className="h-20 w-20 rounded-xl object-cover" alt="" />
                        <div>
                            <h3 className="font-bold text-secondary">{food.name}</h3>
                            <p className="text-primary font-bold">₹{food.price}</p>
                            <p className="text-xs text-secondary-light">{food.category}</p>
                        </div>
                        <button
                            onClick={() => handleDelete(food._id)}
                            className="absolute top-4 right-4 p-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageFoods;
