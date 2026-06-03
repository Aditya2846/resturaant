import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({ items: [], totalAmount: 0 });
    const { user } = useAuth();

    const fetchCart = async () => {
        if (!user) return;
        try {
            const res = await api.get('/cart');
            setCart(res.data.data);
        } catch (err) {
            console.error('Error fetching cart', err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (foodId, quantity = 1) => {
        if (!user) {
            toast.error('Please login to add items to cart');
            return;
        }
        try {
            const res = await api.post('/cart/add', { foodId, quantity });
            setCart(res.data.data);
            toast.success('Item added to cart');
        } catch (err) {
            toast.error('Failed to add item to cart');
        }
    };

    const removeFromCart = async (foodId) => {
        try {
            const res = await api.delete(`/cart/remove/${foodId}`);
            setCart(res.data.data);
            toast.success('Item removed from cart');
        } catch (err) {
            toast.error('Failed to remove item');
        }
    };

    const clearLocalCart = () => setCart({ items: [], totalAmount: 0 });

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, fetchCart, clearLocalCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
