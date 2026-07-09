import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, ShoppingCart, Package, Plus, Edit, Trash2, X, ClipboardList, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { useToast } from '../context/ToastContext';
import { DashboardSkeleton } from '../components/Skeleton';
import { formatCurrency } from '../utils/formatters';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Protect Admin Access
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      addToast('Access denied. Admin permissions required.', 'error');
      navigate('/');
    }
  }, [user, navigate, addToast]);

  // Tab State
  const [activeTab, setActiveTab] = useState('products');

  // API Data States
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [selectedProductId, setSelectedProductId] = useState('');

  // Product Inputs
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [stock, setStock] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const prodRes = await API.get('/products');
      if (prodRes.data.success) {
        setProducts(prodRes.data.products);
      }

      const ordRes = await API.get('/orders');
      if (ordRes.data.success) {
        setOrders(ordRes.data.orders);
      }
    } catch (error) {
      console.error('Error fetching admin data logs:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      loadAdminData();
    }
  }, [user]);

  // Computed Metrics
  const metrics = React.useMemo(() => {
    const totalRev = orders
      .filter(o => o.paymentStatus === 'Paid' || o.orderStatus === 'Delivered')
      .reduce((acc, o) => acc + o.totalAmount, 0);

    const lowStock = products.filter(p => p.stock <= 5).length;

    return {
      revenue: totalRev,
      ordersCount: orders.length,
      productsCount: products.length,
      lowStockAlerts: lowStock
    };
  }, [products, orders]);

  const handleOpenAddModal = () => {
    setModalMode('add');
    setName('');
    setPrice('');
    setDescription('');
    setCategory('');
    setImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop'); // default premium mockup
    setStock('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setModalMode('edit');
    setSelectedProductId(prod._id);
    setName(prod.name);
    setPrice(prod.price);
    setDescription(prod.description);
    setCategory(prod.category);
    setImage(prod.image);
    setStock(prod.stock);
    setIsModalOpen(true);
  };

  const handleSaveProductSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || !description || !category || !image || stock === '') {
      addToast('Please complete all product specifications.', 'warning');
      return;
    }

    const payload = {
      name,
      price: Number(price),
      description,
      category,
      image,
      stock: Number(stock)
    };

    try {
      if (modalMode === 'add') {
        const { data } = await API.post('/products', payload);
        if (data.success) {
          addToast(`Successfully created "${name}" in inventory!`, 'success');
        }
      } else {
        const { data } = await API.put(`/products/${selectedProductId}`, payload);
        if (data.success) {
          addToast(`Successfully updated "${name}" parameters!`, 'success');
        }
      }
      setIsModalOpen(false);
      loadAdminData();
    } catch (error) {
      addToast(error.response?.data?.message || 'Inventory adjustment failed.', 'error');
    }
  };

  const handleDeleteProductClick = async (productId, prodName) => {
    if (window.confirm(`Are you sure you want to permanently delete "${prodName}" from catalog?`)) {
      try {
        const { data } = await API.delete(`/products/${productId}`);
        if (data.success) {
          addToast(`Successfully deleted "${prodName}".`, 'warning');
          loadAdminData();
        }
      } catch (error) {
        addToast('Deletions request failed.', 'error');
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      const { data } = await API.put(`/orders/${orderId}/status`, { orderStatus: status });
      if (data.success) {
        addToast(`Order tracking status updated to "${status}".`, 'success');
        loadAdminData();
      }
    } catch (error) {
      addToast('Status adjustment failed.', 'error');
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Dashboard Title Header */}
      <div className="border-b border-zinc-200/50 pb-5">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">Admin Control Panel</h1>
        <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
          Oversee Shopzy retail volumes, product inventory levels, and order logistics
        </p>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* ================= METRIC HIGHLIGHT WIDGETS ================= */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-zinc-200/50 shadow-soft flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Gross Profits</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{formatCurrency(metrics.revenue)}</h3>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-zinc-200/50 shadow-soft flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Gross Orders</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{metrics.ordersCount} sales</h3>
              </div>
              <div className="p-3 rounded-xl bg-indigo-50 text-brand-600">
                <ShoppingCart className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-zinc-200/50 shadow-soft flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Active Catalog</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{metrics.productsCount} items</h3>
              </div>
              <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
                <Package className="w-6 h-6" />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-zinc-200/50 shadow-soft flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Stock Warnings</p>
                <h3 className="text-xl font-black text-slate-900 mt-1">{metrics.lowStockAlerts} alerts</h3>
              </div>
              <div className={`p-3 rounded-xl ${metrics.lowStockAlerts > 0 ? 'bg-amber-50 text-amber-600 animate-pulse' : 'bg-zinc-50 text-zinc-400'}`}>
                <Package className="w-6 h-6" />
              </div>
            </div>
          </section>

          {/* Tab Selection */}
          <div className="flex gap-4 border-b border-zinc-200/50 pb-px mt-4">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 py-3 px-1.5 text-sm font-bold border-b-2 transition-all ${
                activeTab === 'products'
                  ? 'border-brand-600 text-brand-700 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Package className="w-4.5 h-4.5" />
              Inventory Controller ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 py-3 px-1.5 text-sm font-bold border-b-2 transition-all ${
                activeTab === 'orders'
                  ? 'border-brand-600 text-brand-700 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <ClipboardList className="w-4.5 h-4.5" />
              Customer Orders Console ({orders.length})
            </button>
          </div>

          {/* ================= TAB 1: INVENTORY CONTROLLER ================= */}
          {activeTab === 'products' && (
            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-black uppercase text-slate-900">Catalogue Management</h3>
                <button
                  onClick={handleOpenAddModal}
                  className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand-500/10 active:scale-95 animate-fade-in"
                >
                  <Plus className="w-4.5 h-4.5" />
                  Add Product
                </button>
              </div>

              {/* Products Table grid display */}
              <div className="w-full overflow-x-auto bg-white border border-zinc-200/50 rounded-2xl shadow-soft">
                <table className="w-full border-collapse text-left text-sm font-semibold">
                  <thead className="bg-zinc-50 border-b border-zinc-100 text-xs font-black uppercase text-slate-400">
                    <tr>
                      <th className="p-4">Item Details</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Retail Price</th>
                      <th className="p-4">Stock Levels</th>
                      <th className="p-4 text-center">Adjustments</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 text-slate-700 font-medium">
                    {products.map((prod) => (
                      <tr key={prod._id} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-zinc-50 border border-zinc-100 overflow-hidden shrink-0">
                            <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-slate-800 line-clamp-1 max-w-[200px]">{prod.name}</span>
                        </td>
                        <td className="p-4 text-slate-500">{prod.category}</td>
                        <td className="p-4 text-slate-900 font-bold">{formatCurrency(prod.price)}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                            prod.stock === 0
                              ? 'bg-red-50 text-red-700'
                              : prod.stock <= 5
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            {prod.stock} units
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleOpenEditModal(prod)}
                              className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all"
                              title="Edit specifications"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProductClick(prod._id, prod.name)}
                              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TAB 2: LOGISTICS ORDERS CONSOLE ================= */}
          {activeTab === 'orders' && (
            <div className="flex flex-col gap-4 mt-2">
              <h3 className="font-heading text-sm font-black uppercase text-slate-900 mb-1">Logistics Sales Orders</h3>

              <div className="w-full overflow-x-auto bg-white border border-zinc-200/50 rounded-2xl shadow-soft">
                <table className="w-full border-collapse text-left text-sm font-semibold">
                  <thead className="bg-zinc-50 border-b border-zinc-100 text-xs font-black uppercase text-slate-400">
                    <tr>
                      <th className="p-4">Sales Ref ID</th>
                      <th className="p-4">Client</th>
                      <th className="p-4">Address Detail</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4 text-center">Logistics Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 text-slate-700 font-medium">
                    {orders.map((ord) => (
                      <tr key={ord._id} className="hover:bg-zinc-50/50 transition-colors">
                        <td className="p-4 text-xs font-bold tracking-wider text-slate-400">{ord._id}</td>
                        <td className="p-4">
                          <div className="flex flex-col text-left">
                            <span className="font-bold text-slate-800">{ord.user?.name || 'Shopzy Guest'}</span>
                            <span className="text-[10px] text-slate-400 font-bold leading-none mt-0.5">{ord.user?.email || ''}</span>
                          </div>
                        </td>
                        <td className="p-4 text-xs text-slate-500 leading-relaxed font-medium">
                          {ord.shippingAddress?.street}, {ord.shippingAddress?.city}
                        </td>
                        <td className="p-4 text-xs text-slate-500 font-medium">
                          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase border tracking-wider ${
                            ord.paymentStatus === 'Paid'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                              : 'bg-red-50 text-red-600 border-red-100'
                          }`}>
                            {ord.paymentStatus}
                          </span>
                        </td>
                        <td className="p-4 text-slate-900 font-black text-base">{formatCurrency(ord.totalAmount)}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center">
                            <select
                              value={ord.orderStatus}
                              onChange={(e) => handleUpdateOrderStatus(ord._id, e.target.value)}
                              className="text-xs font-bold text-slate-800 focus:outline-none bg-zinc-50 border border-zinc-200 rounded-lg p-2.5 shadow-sm cursor-pointer hover:border-zinc-300 transition-colors"
                            >
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* ================= CRUD INVENTORY MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          
          <div className="relative bg-white border border-zinc-200 w-full max-w-xl rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-left overflow-y-auto max-h-[90vh] z-50 animate-scale-up">
            
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200/50">
              <h3 className="font-heading text-lg font-black text-slate-900">
                {modalMode === 'add' ? 'Add Inventory Product' : 'Adjust Product Specifications'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Product Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Wireless Headphone Model-X"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Retail Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="129.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Inventory Stock</label>
                  <input
                    type="number"
                    required
                    placeholder="25"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Category</label>
                  <select
                    value={category}
                    required
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20 cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home & Living">Home & Living</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Image Mockup URL</label>
                  <input
                    type="url"
                    required
                    placeholder="https://unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-wider">Description</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Provide full description of item highlight details..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-zinc-50 border border-zinc-200 rounded-xl py-2.5 px-3.5 text-sm font-semibold focus:outline-none focus:border-brand-500/20 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end mt-4 border-t border-zinc-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-zinc-100 hover:bg-zinc-200 text-slate-600 font-bold text-xs px-5 py-3 rounded-xl transition-all"
                >
                  Close Modal
                </button>
                <button
                  type="submit"
                  className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-brand-500/10 active:scale-95"
                >
                  {modalMode === 'add' ? 'Create Product' : 'Save Specifications'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
