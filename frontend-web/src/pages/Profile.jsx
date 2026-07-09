import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, ClipboardList, ChevronDown, ChevronUp, Plus, Trash2, Package, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { useToast } from '../context/ToastContext';
import { CartSkeleton } from '../components/Skeleton';
import { formatCurrency, formatDate } from '../utils/formatters';

const Profile = () => {
  const { user, logout, addAddress, reloadProfile } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Tab state
  const [activeTab, setActiveTab] = useState('orders');

  // Address Inputs
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('USA');
  const [isDefault, setIsDefault] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Orders State
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchMyOrders = async () => {
      setOrdersLoading(true);
      try {
        const { data } = await API.get('/orders/myorders');
        if (data.success) {
          setOrders(data.orders);
        }
      } catch (error) {
        console.error('Error fetching order records:', error.message);
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, navigate]);

  const handleLogoutClick = () => {
    logout();
    navigate('/');
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!street || !city || !state || !zip || !country) {
      addToast('Please complete all address fields.', 'warning');
      return;
    }

    const res = await addAddress({ street, city, state, zip, country, isDefault });
    if (res?.success) {
      // Clear inputs
      setStreet('');
      setCity('');
      setState('');
      setZip('');
      setIsDefault(false);
      setShowAddressForm(false);
      reloadProfile();
    }
  };

  const toggleOrderExpand = (id) => {
    setExpandedOrderId(prev => (prev === id ? '' : id));
  };

  if (!user) return null;

  // Determine status color styling
  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Shipped':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border-red-100';
      case 'Processing':
      default:
        return 'bg-amber-50 text-amber-700 border-amber-100';
    }
  };

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Profile Header Block */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center font-heading text-2xl font-black shadow-inner border border-brand-100">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="font-heading text-xl sm:text-2xl font-black text-slate-900">{user.name}</h1>
            <p className="text-xs text-slate-400 font-bold mt-1 font-heading uppercase tracking-wide">
              {user.role === 'admin' ? '🛡️ Admin Account' : '🛍️ Shopzy Member'} • {user.email}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogoutClick}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-red-200/60 hover:bg-red-50 text-red-600 text-sm font-semibold transition-colors active:scale-95 shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>

      {/* Navigation Tabs split */}
      <div className="flex gap-4 border-b border-zinc-200/50 pb-px">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 py-3 px-1.5 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'orders'
              ? 'border-brand-600 text-brand-700 font-black'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Order History
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center gap-2 py-3 px-1.5 text-sm font-bold border-b-2 transition-all ${
            activeTab === 'addresses'
              ? 'border-brand-600 text-brand-700 font-black'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Saved Addresses
        </button>
      </div>

      {/* ================= TAB CONTROLLERS CONTENT ================= */}
      <div className="mt-2">
        
        {/* ================= tab: ORDERS HISTORY ================= */}
        {activeTab === 'orders' && (
          <div>
            {ordersLoading ? (
              <CartSkeleton />
            ) : orders.length === 0 ? (
              <div className="py-16 text-center border border-zinc-200/40 rounded-2xl bg-white shadow-soft p-12 max-w-md mx-auto flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-slate-400">
                  <Package className="w-7 h-7" />
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-800">No orders placed yet</h3>
                <p className="text-xs text-slate-400 font-bold max-w-xs leading-relaxed">
                  Start browsing our curated premium catalogs and purchase items to see your transactions tracked here.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {orders.map((order) => {
                  const isExpanded = expandedOrderId === order._id;
                  const statusStyle = getStatusColor(order.orderStatus);

                  return (
                    <div
                      key={order._id}
                      className="bg-white border border-zinc-200/50 rounded-2xl overflow-hidden shadow-soft transition-all duration-300 hover:border-zinc-300"
                    >
                      {/* Order Core Card Summary */}
                      <div
                        onClick={() => toggleOrderExpand(order._id)}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 cursor-pointer select-none bg-zinc-50/50"
                      >
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-x-6 gap-y-2 text-left">
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Date Placed</p>
                            <p className="text-sm font-bold text-slate-700 mt-0.5">{formatDate(order.createdAt)}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Grand Total</p>
                            <p className="text-sm font-black text-brand-700 mt-0.5">{formatCurrency(order.totalAmount)}</p>
                          </div>
                          <div className="col-span-2 sm:col-span-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Reference ID</p>
                            <p className="text-xs font-semibold text-slate-500 tracking-wider truncate max-w-[120px] mt-0.5">{order._id}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${statusStyle}`}>
                            {order.orderStatus}
                          </span>
                          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                        </div>
                      </div>

                      {/* Expandable Order Detail Area */}
                      {isExpanded && (
                        <div className="p-5 border-t border-zinc-100 flex flex-col gap-5 animate-slide-down">
                          
                          {/* Items Purchased List */}
                          <div className="flex flex-col gap-3.5">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Ordered Items</h4>
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex items-center justify-between gap-4 text-sm font-semibold">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-100 overflow-hidden shrink-0">
                                    <img src={item.product?.image} alt={item.product?.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                    <h5 className="text-slate-800 line-clamp-1 max-w-sm">{item.product?.name || 'Seeded Premium Product'}</h5>
                                    <p className="text-xs text-slate-400 font-bold mt-0.5">
                                      {formatCurrency(item.price)} <span className="font-heading font-black text-brand-600">x{item.quantity}</span>
                                    </p>
                                  </div>
                                </div>
                                <span className="text-slate-800 font-bold">
                                  {formatCurrency(item.price * item.quantity)}
                                </span>
                              </div>
                            ))}
                          </div>

                          <hr className="border-zinc-100" />

                          {/* Logistics & Address Info */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                            <div>
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">Shipping Address</h4>
                              <p className="text-slate-600 leading-relaxed font-medium">
                                {order.shippingAddress.street}<br />
                                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}<br />
                                {order.shippingAddress.country}
                              </p>
                            </div>
                            <div>
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">Payment Logistics</h4>
                              <p className="text-slate-600 leading-relaxed font-medium">
                                Method: <span className="font-bold text-slate-800">{order.paymentMethod}</span><br />
                                Status: <span className="font-bold text-slate-800">{order.paymentStatus}</span>
                              </p>
                            </div>
                          </div>

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================= tab: ADDRESS MANAGER ================= */}
        {activeTab === 'addresses' && (
          <div className="flex flex-col gap-6">
            
            {/* Header: Toggle Form Button */}
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-sm font-black uppercase text-slate-900">
                Your Saved Shipping Records
              </h3>
              {!showAddressForm && (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                  Add Address
                </button>
              )}
            </div>

            {/* Expandable Add Address Form */}
            {showAddressForm && (
              <form
                onSubmit={handleAddAddress}
                className="bg-white border border-zinc-200 p-6 rounded-2xl shadow-soft flex flex-col gap-4 animate-slide-down"
              >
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

                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="checkbox"
                    id="default"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500/30 border-zinc-300"
                  />
                  <label htmlFor="default" className="text-xs text-slate-500 font-bold select-none cursor-pointer">
                    Set as default delivery address
                  </label>
                </div>

                <div className="flex gap-3 justify-end mt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(false)}
                    className="bg-zinc-100 hover:bg-zinc-200 text-slate-600 font-bold text-xs px-5 py-2.5 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/10 active:scale-95"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}

            {/* List of saved addresses cards */}
            {user.addresses.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-zinc-50 border border-zinc-200/30 text-slate-400 font-semibold text-sm">
                No delivery addresses added yet. Complete checkout shipping fields or add an address above.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {user.addresses.map((addr) => (
                  <div
                    key={addr._id}
                    className={`p-5 rounded-2xl bg-white border shadow-soft flex flex-col justify-between items-start gap-4 transition-colors hover:border-zinc-300 relative ${
                      addr.isDefault ? 'border-brand-600' : 'border-zinc-200/50'
                    }`}
                  >
                    {addr.isDefault && (
                      <span className="absolute top-4 right-4 px-2 py-0.5 bg-brand-50 text-brand-700 text-[10px] font-black rounded border border-brand-100 uppercase tracking-wide">
                        Default
                      </span>
                    )}

                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-zinc-100 text-slate-400 mt-0.5">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="text-left font-semibold">
                        <p className="text-slate-800 text-sm">{addr.street}</p>
                        <p className="text-slate-500 text-xs mt-1">
                          {addr.city}, {addr.state} {addr.zip}<br />
                          {addr.country}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};

export default Profile;
