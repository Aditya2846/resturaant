import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Utensils, ShoppingBag, ArrowLeft } from 'lucide-react';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/admin/restaurants', icon: <Utensils size={20} />, label: 'Restaurants' },
        { path: '/admin/orders', icon: <ShoppingBag size={20} />, label: 'Orders' },
    ];

    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] bg-gray-50">
            {/* Admin Sidebar */}
            <aside className="w-full md:w-64 bg-secondary text-white p-6">
                <div className="mb-10 flex items-center gap-2 px-2">
                    <div className="h-8 w-1 bg-primary rounded-full"></div>
                    <h2 className="text-xl font-bold tracking-tight">Admin Portal</h2>
                </div>

                <nav className="space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${location.pathname === item.path ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="mt-20 px-2">
                    <Link to="/" className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary transition-colors uppercase tracking-widest">
                        <ArrowLeft size={14} /> Back to Site
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-grow p-4 md:p-8 overflow-y-auto">
                {children}
            </div>
        </div>
    );
};

export default AdminLayout;
