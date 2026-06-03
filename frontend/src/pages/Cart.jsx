import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from '../components/Image';

const Cart = () => {
    const { cart, removeFromCart } = useCart();
    const navigate = useNavigate();

    if (cart.items.length === 0) {
        return (
            <div className="flex-grow flex flex-col justify-center items-center p-10 mt-10">
                <div className="h-64 w-64 bg-gray-100 rounded-full flex items-center justify-center mb-8">
                    <ShoppingBag size={80} className="text-gray-300" />
                </div>
                <h2 className="text-2xl font-bold text-secondary">Your cart is empty</h2>
                <p className="text-secondary-light mt-2 mb-8 text-center max-w-xs">
                    Good food is always cooking! Go ahead, order some yummy items from the menu.
                </p>
                <Link to="/" className="btn-primary">
                    SEE RESTAURANTS NEAR YOU
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-10 flex items-center gap-3">
                <ShoppingBag className="text-primary" />
                Review Your Cart
            </h1>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Cart Items */}
                <div className="flex-grow space-y-4">
                    {cart.items.map((item) => (
                        <div key={item.foodItem._id} className="bg-white rounded-2xl p-4 flex items-center gap-4 border border-gray-100 shadow-sm">
                            <Image
                                src={item.foodItem.image}
                                className="w-20 h-20 rounded-xl object-cover"
                                alt={item.foodItem.name}
                            />
                            <div className="flex-grow">
                                <h3 className="font-bold text-secondary text-lg">{item.foodItem.name}</h3>
                                <div className="flex items-center gap-4 mt-1">
                                    <span className="text-sm font-semibold text-secondary-light">Quantity: {item.quantity}</span>
                                    <span className="text-primary font-bold">₹{item.foodItem.price * item.quantity}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.foodItem._id)}
                                className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="lg:w-96">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 sticky top-24">
                        <div className="bg-secondary p-4 text-white font-bold">Bill Summary</div>
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between text-secondary-light">
                                <span>Item Total</span>
                                <span>₹{cart.totalAmount}</span>
                            </div>
                            <div className="flex justify-between text-secondary-light border-b pb-4 border-dashed border-gray-200">
                                <span>Delivery Fee</span>
                                <span className="text-green-600 font-bold underline">FREE</span>
                            </div>
                            <div className="flex justify-between items-center text-xl font-extrabold text-secondary pt-2">
                                <span>TO PAY</span>
                                <span>₹{cart.totalAmount}</span>
                            </div>

                            <button
                                onClick={() => navigate('/checkout')}
                                className="w-full mt-6 py-4 btn-primary flex items-center justify-center gap-2 group"
                            >
                                CHECKOUT
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
