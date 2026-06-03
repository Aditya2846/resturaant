import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { Star, Clock, Plus, Info, ChevronRight, MapPin, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../components/Image';

const RestaurantDetails = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resRes, foodRes] = await Promise.all([
                    api.get(`/restaurants/${id}`),
                    api.get(`/foods/${id}`)
                ]);
                setRestaurant(resRes.data.data);
                setFoods(foodRes.data.data);
            } catch (err) {
                console.error('Error fetching details', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const foodsByCategory = useMemo(() => {
        return foods.reduce((acc, food) => {
            const cat = food.category || 'Main Course';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(food);
            return acc;
        }, {});
    }, [foods]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-gray-500 font-medium animate-pulse">Preparing the menu for you...</p>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Parallax Hero Section */}
            <div className="relative h-[450px] overflow-hidden">
                <motion.div 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0"
                >
                    <Image
                        src={restaurant.image}
                        className="w-full h-full object-cover"
                        alt={restaurant.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </motion.div>

                <div className="container mx-auto px-4 h-full flex items-end pb-12 relative z-10">
                    <div className="w-full">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-primary font-black mb-4 bg-white/10 backdrop-blur-md w-fit px-4 py-1.5 rounded-full border border-white/20"
                        >
                            <ShieldCheck size={16} />
                            <span className="text-xs uppercase tracking-widest">Premium Partner</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight"
                        >
                            {restaurant.name}
                        </motion.h1>
                        
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-6 items-center text-gray-200"
                        >
                            <div className="flex items-center gap-2 font-bold">
                                <Star size={20} className="text-yellow-400 fill-yellow-400" />
                                <span className="text-xl">4.8</span>
                                <span className="text-gray-400 text-sm font-medium">(2.5k+ ratings)</span>
                            </div>
                            <div className="h-1.5 w-1.5 rounded-full bg-gray-500" />
                            <div className="flex items-center gap-2 font-bold">
                                <Clock size={20} className="text-primary" />
                                <span>25-35 MINS</span>
                            </div>
                            <div className="h-1.5 w-1.5 rounded-full bg-gray-500" />
                            <div className="flex items-center gap-2 font-bold">
                                <MapPin size={20} className="text-gray-400" />
                                <span>{restaurant.address.split(',')[0]}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Info & Categories Sidebar */}
                    <aside className="lg:w-1/4">
                        <div className="glass p-8 rounded-3xl sticky top-24">
                            <h3 className="text-xl font-black mb-6">Explore Menu</h3>
                            <div className="space-y-2">
                                {Object.keys(foodsByCategory).map((cat) => (
                                    <a
                                        key={cat}
                                        href={`#${cat.replace(/\s+/g, '-').toLowerCase()}`}
                                        className="flex items-center justify-between group p-3 rounded-xl hover:bg-white/50 transition-all font-bold text-gray-600 hover:text-primary"
                                    >
                                        {cat}
                                        <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </a>
                                ))}
                            </div>
                            <div className="mt-10 p-6 bg-orange-50 rounded-2xl border border-orange-100">
                                <p className="text-xs font-black text-primary uppercase tracking-widest mb-2">Special Note</p>
                                <p className="text-sm text-gray-600">{restaurant.description}</p>
                            </div>
                        </div>
                    </aside>

                    {/* Right: Menu Selection */}
                    <div className="lg:w-3/4 space-y-16">
                        {Object.entries(foodsByCategory).map(([category, items]) => (
                            <section key={category} id={category.replace(/\s+/g, '-').toLowerCase()}>
                                <div className="flex items-center gap-4 mb-8">
                                    <h2 className="text-3xl font-black text-secondary">{category}</h2>
                                    <div className="h-0.5 flex-grow bg-gray-100" />
                                    <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">{items.length} items</span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {items.map((food, index) => (
                                        <motion.div
                                            key={food._id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="card-premium group overflow-hidden p-0 flex h-44"
                                        >
                                            <div className="flex-grow p-6 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex items-start justify-between">
                                                        <h4 className="text-lg font-black text-secondary leading-tight line-clamp-1">{food.name}</h4>
                                                    </div>
                                                    <p className="text-primary font-black text-xl mt-1">₹{food.price}</p>
                                                </div>
                                                <button
                                                    onClick={() => addToCart(food._id)}
                                                    className="btn-primary py-2 px-6 text-sm w-fit mt-auto"
                                                >
                                                    Add to Basket
                                                </button>
                                            </div>
                                            <div className="w-44 h-44 flex-shrink-0 relative overflow-hidden">
                                                <Image
                                                    src={food.image}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    alt={food.name}
                                                />
                                                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantDetails;
