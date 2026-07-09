import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Lock, ShieldCheck, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import API from '../services/api';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatters';

const Checkout = () => {
  const { user } = useAuth();
  const { cart, cartTotal, cartCount, clearCart } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Address State
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('USA');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  // Page States
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Protect route
  useEffect(() => {
    if (!user) {
      addToast('Please sign in to complete checkout.', 'warning');
      navigate('/login?redirect=checkout');
    } else if (user.addresses && user.addresses.length > 0) {
      // Auto fill with default address if exists
      const def = user.addresses.find(a => a.isDefault) || user.addresses[0];
      setStreet(def.street);
      setCity(def.city);
      setState(def.state);
      setZip(def.zip);
      setCountry(def.country);
    }
  }, [user, navigate, addToast]);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!street || !city || !state || !zip || !country) {
      addToast('Please fill in all shipping fields.', 'warning');
      return;
    }

    setLoading(true);
    try {
      const orderPayload = {
        items: cart.items,
        shippingAddress: { street, city, state, zip, country },
        paymentMethod,
        totalAmount: cartTotal
      };

      const { data } = await API.post('/orders', orderPayload);
      if (data.success) {
        setPlacedOrderId(data.order._id);
        setOrderSuccess(true);
        clearCart();
        addToast('Order placed successfully!', 'success');
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to place order.';
      addToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  // If order is successful, render dynamic Thank You landing block
  if (orderSuccess) {
    return (
      <div className="py-16 text-center max-w-xl mx-auto flex flex-col items-center gap-5">
        <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-soft">
          <CheckCircle className="w-10 h-10" />
        </div>
        <div>
          <h2 className="font-heading text-3xl font-black text-slate-800">Thank You for Your Order!</h2>
          <p className="text-sm text-slate-400 font-bold mt-2 leading-relaxed">
            Your purchase was processed successfully. We've sent a detailed invoice and shipping code to your email.
          </p>
          <div className="p-3 bg-zinc-50 border border-zinc-150 rounded-xl mt-4 font-semibold text-xs text-slate-500 max-w-xs mx-auto">
            Order Reference ID:<br />
            <span className="font-black text-slate-800 tracking-wider font-heading">{placedOrderId}</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
          <Link
            to="/profile"
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md"
          >
            Track Order Progress
          </Link>
          <Link
            to="/products"
            className="bg-zinc-100 hover:bg-zinc-200 text-slate-700 font-bold text-sm px-6 py-3.5 rounded-xl transition-all"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartCount === 0) {
    return (
      <div className="py-16 text-center max-w-xl mx-auto flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-slate-400">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h2 className="font-heading text-lg font-bold text-slate-800">Your cart is empty</h2>
        <Link to="/products" className="bg-brand-600 text-white font-bold text-xs px-5 py-3 rounded-xl">
          Return to Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Page Title Header */}
      <div className="border-b border-zinc-200/50 pb-5">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">Secure Checkout</h1>
        <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
          Complete shipping details and authorize your premium purchase
        </p>
      </div>

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Forms for Shipping Address & Payment */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Section 1: Shipping Address Form */}
          <div className="bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft">
            <h3 className="font-heading text-sm font-black uppercase text-slate-900 flex items-center gap-2 mb-5">
              <MapPin className="w-4.5 h-4.5 text-brand-600" />
              1. Delivery Address
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="123 Luxury Blvd, Apt 4"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider">City</label>
                <input
                  type="text"
                  required
                  placeholder="Tech City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider">State / Province</label>
                <input
                  type="text"
                  required
                  placeholder="California"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider">ZIP / Postal Code</label>
                <input
                  type="text"
                  required
                  placeholder="94016"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Country</label>
                <input
                  type="text"
                  required
                  placeholder="USA"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="bg-zinc-50/50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Selector */}
          <div className="bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft">
            <h3 className="font-heading text-sm font-black uppercase text-slate-900 flex items-center gap-2 mb-5">
              <CreditCard className="w-4.5 h-4.5 text-brand-600" />
              2. Payment Authorization
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { name: 'Cash on Delivery', desc: 'Pay with cash upon receipt' },
                { name: 'Card', desc: 'Authorize card (simulated)' },
                { name: 'UPI', desc: 'Quick scan (simulated)' },
              ].map((opt) => (
                <label
                  key={opt.name}
                  className={`flex flex-col gap-1.5 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === opt.name
                      ? 'border-brand-600 bg-brand-50/30'
                      : 'border-zinc-200 hover:border-zinc-300 bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.name}
                    checked={paymentMethod === opt.name}
                    onChange={() => setPaymentMethod(opt.name)}
                    className="hidden"
                  />
                  <span className="font-heading text-sm font-black text-slate-800">{opt.name}</span>
                  <span className="text-[10px] text-slate-400 font-bold leading-tight">{opt.desc}</span>
                </label>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Checkout Pricing Summary Box */}
        <aside className="w-full bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft flex flex-col gap-5 sticky top-24">
          <h3 className="font-heading text-sm font-black uppercase text-slate-900 border-b border-zinc-100 pb-3">
            Secure Summary
          </h3>

          {/* Items breakdown list */}
          <div className="max-h-48 overflow-y-auto flex flex-col gap-3 pr-1">
            {cart.items.map((item) => (
              <div key={item.product._id} className="flex items-center justify-between text-xs font-semibold gap-3">
                <span className="text-slate-500 line-clamp-1 flex-1">
                  {item.product.name} <span className="text-[10px] font-black text-brand-600 font-heading">x{item.quantity}</span>
                </span>
                <span className="text-slate-800 font-bold text-right shrink-0">
                  {formatCurrency(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-zinc-100" />

          {/* Final Billing total representation */}
          <div className="flex items-center justify-between text-slate-800">
            <span className="font-heading font-black text-sm uppercase">Total Authorized</span>
            <span className="text-lg font-black text-brand-700">
              {formatCurrency(cartTotal)}
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg active:scale-95 transition-all duration-300 mt-2 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Completing Transaction...' : 'Complete Authorized Purchase'}
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Secure Assurances Footer */}
          <div className="flex flex-col gap-2.5 mt-2 bg-zinc-50 border border-zinc-150 p-3 rounded-xl">
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>SSL Encryption protected connections</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>30-days money back refund assurances</span>
            </div>
          </div>
        </aside>

      </form>

    </div>
  );
};

export default Checkout;
