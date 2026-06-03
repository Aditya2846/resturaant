import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Menu } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const { cart } = useCart();

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <span className="bg-primary text-white p-1 rounded">Food</span>Dash
                </Link>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-4 text-secondary-light">
                        <span className="text-sm font-medium">Phagwara, Punjab</span>
                    </div>

                    <div className="flex items-center gap-5">
                        {isAdmin && (
                            <Link to="/admin/dashboard" className="text-sm font-semibold text-secondary hover:text-primary transition-colors">
                                Admin Panel
                            </Link>
                        )}

                        <Link to="/cart" className="relative text-secondary hover:text-primary transition-colors">
                            <ShoppingCart size={24} />
                            {cart.items?.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                    {cart.items.length}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link to="/orders" className="hidden sm:block text-sm font-medium hover:text-primary transition-colors">
                                    Orders
                                </Link>
                                <button
                                    onClick={logout}
                                    className="p-1 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut size={20} />
                                </button>
                                <div className="h-8 w-8 rounded-full bg-primary-light text-primary flex items-center justify-center text-xs font-bold ring-2 ring-primary/20">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-primary py-1.5 px-5 text-sm">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
