import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { MapPin, CreditCard, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Checkout = () => {
    const { cart, clearLocalCart } = useCart();
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderDone, setOrderDone] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (!address) return toast.error('Please enter delivery address');

        setIsSubmitting(true);
        try {
            await api.post('/orders', {
                deliveryAddress: address,
                paymentMethod
            });
            clearLocalCart();
            setOrderDone(true);
            setTimeout(() => {
                navigate('/orders');
            }, 3000);
        } catch (err) {
            toast.error('Failed to place order');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (orderDone) {
        return (
            <div className="flex-grow flex flex-col items-center justify-center p-10 py-32 text-center">
                <div className="h-32 w-32 bg-green-100 rounded-full flex items-center justify-center mb-8 animate-bounce">
                    <CheckCircle2 size={64} className="text-green-600" />
                </div>
                <h1 className="text-4xl font-extrabold text-secondary mb-4">Order Placed Successfully!</h1>
                <p className="text-secondary-light text-lg">Your food is being prepared. Redirecting to your orders...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-10">Checkout</h1>

            <div className="flex flex-col lg:flex-row gap-10">
                <div className="flex-grow space-y-8">
                    {/* Address Section */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <MapPin className="text-primary" />
                            Delivery Address
                        </h2>
                        <textarea
                            rows="4"
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            placeholder="Enter your full address in Phagwara, Punjab..."
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    {/* Payment Section */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <CreditCard className="text-primary" />
                            Payment Method
                        </h2>
                        <div className="space-y-4">
                            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/5' : 'border-gray-100'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    className="hidden"
                                    checked={paymentMethod === 'COD'}
                                    onChange={() => setPaymentMethod('COD')}
                                />
                                <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'COD' ? 'border-primary' : 'border-gray-300'}`}>
                                    {paymentMethod === 'COD' && <div className="h-2.5 w-2.5 bg-primary rounded-full"></div>}
                                </div>
                                <span className="font-bold text-secondary">Cash on Delivery</span>
                            </label>

                            <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'Online' ? 'border-primary bg-primary/5' : 'border-gray-100 opacity-50 cursor-not-allowed'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    className="hidden"
                                    disabled
                                />
                                <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                                <span className="font-bold text-secondary">Online Payment (Coming Soon)</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Bill Card */}
                <div className="lg:w-96">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 sticky top-24">
                        <div className="bg-secondary p-4 text-white font-bold flex items-center gap-2">
                            <ShoppingBag size={18} /> Order Summary
                        </div>
                        <div className="p-6 space-y-4">
                            {cart.items.map(item => (
                                <div key={item.foodItem._id} className="flex justify-between text-sm">
                                    <span className="text-secondary-light">{item.foodItem.name} x {item.quantity}</span>
                                    <span className="font-bold text-secondary">₹{item.foodItem.price * item.quantity}</span>
                                </div>
                            ))}
                            <div className="border-t pt-4 mt-4">
                                <div className="flex justify-between items-center text-xl font-extrabold text-secondary">
                                    <span>Total Amount</span>
                                    <span>₹{cart.totalAmount}</span>
                                </div>
                            </div>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={isSubmitting}
                                className="w-full mt-6 py-4 btn-primary disabled:opacity-50"
                            >
                                {isSubmitting ? 'PLACING ORDER...' : 'PLACE ORDER'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
