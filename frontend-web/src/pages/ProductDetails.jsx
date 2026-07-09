import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingCart, ArrowLeft, Minus, Plus, Shield, Truck, Sparkles, RefreshCcw } from 'lucide-react';
import API from '../services/api';
import { useCart } from '../context/CartContext';
import { DetailsSkeleton } from '../components/Skeleton';
import { formatCurrency } from '../utils/formatters';
import ProductMediaViewer from '../components/ProductMediaViewer';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/products/${id}`);
        if (data.success) {
          setProduct(data.product);
        }
      } catch (error) {
        console.error('Error fetching product details:', error.message);
        navigate('/products'); // Redirect back on fail
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const isSaved = product ? isInWishlist(product._id) : false;

  const handleDecreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  if (loading) {
    return (
      <div className="py-8 text-left">
        <DetailsSkeleton />
      </div>
    );
  }

  if (!product) return null;

  // Determine stock labels
  const getStockStatus = () => {
    if (product.stock === 0) {
      return { text: 'Out of Stock', css: 'bg-red-50 text-red-700 border-red-100' };
    }
    if (product.stock <= 5) {
      return { text: `Only ${product.stock} left in stock`, css: 'bg-amber-50 text-amber-700 border-amber-100' };
    }
    return { text: 'In Stock & Ready to Ship', css: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Back navigation shortcut */}
      <Link
        to="/products"
        className="flex items-center gap-2 text-slate-500 hover:text-brand-600 text-sm font-semibold self-start transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to catalog
      </Link>

      {/* Main Details grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mt-2">
        
        {/* Left Column: Media Box */}
        <div className="flex flex-col gap-6">
          <ProductMediaViewer product={product} />
        </div>

        {/* Right Column: Info Details */}
        <div className="flex flex-col gap-5 sm:gap-6 pt-2">
          
          {/* Tag, Badge and Title */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-lg bg-brand-50 text-brand-700 text-xs font-black tracking-wide uppercase border border-brand-100/30">
                {product.category}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-bold border ${stockStatus.css}`}>
                {stockStatus.text}
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* Ratings Summary */}
            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400 gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < Math.round(product.rating?.rate || 4.5) ? 'fill-current' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-700">{product.rating?.rate || '4.5'}</span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-bold text-slate-400">({product.rating?.count || '120'} customer reviews)</span>
            </div>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Pricing Box */}
          <div className="flex flex-col gap-1">
            <span className="text-xs font-black text-slate-400 uppercase tracking-wider">Suggested retail price</span>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-slate-900 leading-none">
                {formatCurrency(product.price)}
              </span>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                Tax calculated at checkout
              </span>
            </div>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Description */}
          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-sm font-black uppercase tracking-wider text-slate-900">About this product</h3>
            <p className="text-slate-500 text-sm font-semibold leading-relaxed">
              {product.description}
            </p>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Quantity Selector & CTAs */}
          <div className="flex flex-col gap-5">
            {product.stock > 0 && (
              <div className="flex items-center gap-4">
                <span className="text-xs font-black text-slate-400 uppercase tracking-wider">Select Quantity</span>
                <div className="flex items-center border border-zinc-200 rounded-xl bg-zinc-50 p-1 shadow-soft">
                  <button
                    onClick={handleDecreaseQuantity}
                    disabled={quantity <= 1}
                    className="p-2 rounded-lg hover:bg-white text-slate-500 disabled:text-slate-300 disabled:hover:bg-transparent transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-heading font-black text-sm text-slate-800">
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncreaseQuantity}
                    disabled={quantity >= product.stock}
                    className="p-2 rounded-lg hover:bg-white text-slate-500 disabled:text-slate-300 disabled:hover:bg-transparent transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* CTAs Trigger Stack */}
            <div className="flex flex-wrap gap-4 mt-2">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 min-w-[200px] h-12 flex items-center justify-center gap-2 font-bold text-sm rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.01] ${
                  product.stock === 0
                    ? 'bg-zinc-100 text-zinc-400 border border-zinc-200 cursor-not-allowed shadow-none'
                    : 'bg-brand-600 text-white hover:bg-brand-700 active:scale-95 shadow-brand-500/10'
                }`}
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                {product.stock === 0 ? 'Sold Out' : 'Add to Shopping Cart'}
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-soft transition-all duration-300 ${
                  isSaved
                    ? 'bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100'
                    : 'bg-white border-zinc-200 text-slate-400 hover:text-rose-500 hover:bg-zinc-50'
                }`}
                title="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 stroke-[2] ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <hr className="border-zinc-200/50" />

          {/* Secure Assurances Footer grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2.5 text-xs text-slate-500 font-semibold leading-tight">
              <Truck className="w-5 h-5 text-slate-400 shrink-0" />
              <span>Complimentary shipping on orders over ₹1,000</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-500 font-semibold leading-tight">
              <Shield className="w-5 h-5 text-slate-400 shrink-0" />
              <span>Two-year warranty & lifetime hardware support</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProductDetails;
