import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useCart();

  const isSaved = isInWishlist(product._id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="group relative bg-white border border-zinc-200/50 rounded-2xl p-3 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Product Image Section */}
      <Link to={`/products/${product._id}`} className="block relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-50 border border-zinc-100 mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Floating Category Badge */}
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[10px] font-black tracking-wide uppercase text-slate-800 border border-white shadow-soft">
          {product.category}
        </span>

        {/* Floating Wishlist Heart */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2.5 right-2.5 p-2 rounded-lg backdrop-blur-sm transition-all duration-300 border shadow-soft ${
            isSaved 
              ? 'bg-rose-50 border-rose-100 text-rose-500 hover:bg-rose-100' 
              : 'bg-white/80 border-white text-slate-400 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4.5 h-4.5 stroke-[2.5] ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </Link>

      {/* Info & Meta */}
      <div className="flex-1 flex flex-col justify-between px-1">
        <div>
          {/* Rating Summary */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-black text-slate-700">{product.rating?.rate || '4.5'}</span>
            <span className="text-[10px] text-slate-400 font-bold">({product.rating?.count || '0'})</span>
          </div>

          {/* Product Name */}
          <Link to={`/products/${product._id}`} className="block mb-2">
            <h3 className="text-sm font-bold text-slate-800 hover:text-brand-600 transition-colors leading-snug line-clamp-2 min-h-[40px]">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Bottom CTA Block */}
        <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-zinc-100">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider leading-none mb-0.5">Price</p>
            <p className="text-base font-black text-slate-900 leading-none">
              {formatCurrency(product.price)}
            </p>
          </div>

          <button
            onClick={handleAddToCartClick}
            disabled={product.stock === 0}
            className={`p-2.5 rounded-xl flex items-center justify-center transition-all duration-300 ${
              product.stock === 0
                ? 'bg-zinc-100 text-zinc-400 border border-zinc-200/40 cursor-not-allowed'
                : 'bg-brand-600 text-white hover:bg-brand-700 active:scale-95 shadow-md shadow-brand-500/10'
            }`}
            title={product.stock === 0 ? "Out of Stock" : "Add to Cart"}
          >
            <ShoppingCart className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
