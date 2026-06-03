import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Star, Clock, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../components/Image';

const categories = ['All', 'Punjabi', 'Sweets', 'Fast Food', 'Chinese', 'Italian', 'Healthy'];

const Home = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const res = await api.get('/restaurants');
                setRestaurants(res.data.data);
            } catch (err) {
                console.error('Error fetching restaurants', err);
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurants();
    }, []);

    const filteredRestaurants = useMemo(() => {
        return restaurants.filter(restaurant => {
            const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                restaurant.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory === 'All' || 
                                  restaurant.description.includes(activeCategory) || 
                                  restaurant.name.includes(activeCategory);
            return matchesSearch && matchesCategory;
        });
    }, [restaurants, searchQuery, activeCategory]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-gray-500 font-medium animate-pulse">Finding best tastes for you...</p>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Hero Section with Aurora Background */}
            <div className="aurora-bg min-h-[500px] flex items-center relative py-20 px-4">
                <div className="container mx-auto relative z-10">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-block px-4 py-1.5 rounded-full glass-dark text-primary text-sm font-bold mb-6"
                        >
                            🚀 Faster than your hunger
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"
                        >
                            Delicious Food, <span className="text-primary">Delivered</span> <br /> In Phagwara
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-gray-400 mb-10 max-w-xl"
                        >
                            Explore top-rated restaurants, local favorites, and hidden gems. The best flavors of the city, now just a click away.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="relative max-w-2xl"
                        >
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search for restaurants or dishes..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-16 pr-8 py-5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-lg shadow-2xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-12 relative z-20">
                {/* Category Filters */}
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Restaurant Section */}
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-black text-secondary flex items-center gap-3">
                            Nearby Restaurants
                            <div className="h-2 w-2 rounded-full bg-primary" />
                        </h2>
                        <p className="text-gray-500 mt-1">Handpicked spots just for you</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold text-primary cursor-pointer hover:underline">
                        <Filter size={16} />
                        Sort & Filter
                    </div>
                </div>

                <AnimatePresence mode="popLayout">
                    {filteredRestaurants.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100"
                        >
                            <p className="text-gray-400 text-lg">We couldn't find any restaurants matching "{searchQuery || activeCategory}"</p>
                            <button 
                                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                                className="mt-4 text-primary font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {filteredRestaurants.map((restaurant, index) => (
                                <motion.div
                                    key={restaurant._id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Link to={`/restaurant/${restaurant._id}`} className="group card-premium overflow-hidden block h-full flex flex-col">
                                        <div className="relative h-56 overflow-hidden">
                                            <Image
                                                src={restaurant.image}
                                                alt={restaurant.name}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-xl">
                                                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                                                4.5
                                            </div>
                                            {index === 0 && (
                                                <div className="absolute top-4 left-4 bg-primary px-3 py-1.5 rounded-full text-[10px] text-white font-black uppercase tracking-wider shadow-lg">
                                                    Trending
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6 flex-grow flex flex-col">
                                            <h3 className="text-xl font-black text-secondary group-hover:text-primary transition-colors leading-tight">
                                                {restaurant.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 mt-2 line-clamp-2 flex-grow">
                                                {restaurant.description}
                                            </p>
                                            <div className="mt-6 pt-5 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500 font-bold">
                                                <div className="flex items-center gap-1.5">
                                                    <div className="w-6 h-6 rounded-full bg-orange-50 flex items-center justify-center">
                                                        <MapPin size={12} className="text-primary" />
                                                    </div>
                                                    <span className="truncate max-w-[120px]">{restaurant.address}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Clock size={14} className="text-gray-400" />
                                                    <span>25-35 MIN</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Home;
