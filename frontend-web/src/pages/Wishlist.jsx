import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist, wishlistCount } = useCart();

  if (wishlistCount === 0) {
    return (
      <div className="py-16 text-center max-w-xl mx-auto flex flex-col items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-zinc-50 border border-zinc-150 flex items-center justify-center text-slate-400 shadow-soft">
          <Heart className="w-9 h-9" />
        </div>
        <div>
          <h2 className="font-heading text-2xl font-black text-slate-800">Your wishlist is empty</h2>
          <p className="text-sm text-slate-400 font-bold mt-1.5 leading-relaxed">
            Save items that you like to access them later, receive stock warnings, or complete quick checkouts.
          </p>
        </div>
        <Link
          to="/products"
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md mt-2"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Page Title Header */}
      <div className="border-b border-zinc-200/50 pb-5">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">Your Saved Items</h1>
        <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
          Keep track of your favorite products and purchase them anytime
        </p>
      </div>

      {/* Grid of Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

    </div>
  );
};

export default Wishlist;
