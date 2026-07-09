import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ShieldCheck, Headphones, ArrowRight } from 'lucide-react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import { CardSkeleton } from '../components/Skeleton';

const CategoryShortcut = ({ cat }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <Link
      to={cat.path}
      className="flex items-center gap-3.5 p-2 pr-5 bg-white border border-zinc-200/60 rounded-full shadow-sm hover:shadow-soft hover:scale-[1.03] hover:border-brand-500/30 transition-all duration-300 group shrink-0 min-w-[180px] sm:min-w-0"
    >
      <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden bg-zinc-100 shadow-sm border border-zinc-100">
        {!loaded && (
          <div className="absolute inset-0 bg-zinc-200 animate-pulse-soft" />
        )}
        <img
          src={cat.image}
          alt={cat.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      <div className="flex flex-col">
        <h3 className="font-heading text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors leading-tight mb-0.5">{cat.name}</h3>
        <span className="text-xs font-semibold text-slate-400">{cat.count}</span>
      </div>
    </Link>
  );
};

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await API.get('/products');
        if (data.success) {
          // Take first 4 items as featured
          setFeaturedProducts(data.products.slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching featured products:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    { name: 'Electronics', count: '45+ Items', path: '/products?category=Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop' },
    { name: 'Fashion', count: '120+ Items', path: '/products?category=Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop' },
    { name: 'Home & Living', count: '80+ Items', path: '/products?category=Home%20%26%20Living', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop' },
    { name: 'Beauty', count: '35+ Items', path: '/products?category=Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop' },
    { name: 'Sports', count: '60+ Items', path: '/products?category=Sports', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop' },
  ];

  return (
    <div className="flex flex-col gap-8 sm:gap-14 pb-16">
      
      {/* 📁 Modern Shortcuts Categories Section (TOP) */}
      <section className="w-full mt-4 sm:mt-6 px-4 sm:px-0">
        <div className="flex md:grid md:grid-cols-4 lg:grid-cols-5 gap-4 overflow-x-auto pb-4 snap-x hide-scroll" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {categories.map((cat, idx) => (
            <CategoryShortcut key={idx} cat={cat} />
          ))}
        </div>
      </section>

      {/* 🚀 Dynamic Hero Section */}
      <section className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-brand-50 to-indigo-100/40 border border-brand-100/20 shadow-premium p-6 sm:p-12 lg:p-16 flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12">
        {/* Content */}
        <div className="flex-1 flex flex-col items-start gap-5 sm:gap-6 text-left max-w-xl">
          <span className="px-3.5 py-1.5 rounded-full bg-brand-100 text-brand-700 font-heading text-xs font-black tracking-wider uppercase border border-brand-200/30">
            Summer Collection 2026
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
            Elevate Your Everyday With <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-500">Premium Products</span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base font-semibold leading-relaxed">
            Discover a curated collection of modern tech, elegant apparel, and home essentials tailored for those who appreciate premium quality and clean design.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              to="/products"
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 active:scale-95 transition-all duration-300"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products?category=Electronics"
              className="flex items-center justify-center bg-white hover:bg-zinc-50 text-slate-700 border border-zinc-200/80 font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-300"
            >
              View Tech Deals
            </Link>
          </div>
        </div>

        {/* Hero Image / Illustration Mockup */}
        <div className="flex-1 w-full max-w-md lg:max-w-none relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-white">
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop"
            alt="Premium Headphones Promo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
          {/* Floating discount badge */}
          <div className="absolute bottom-6 right-6 p-4 rounded-2xl glass shadow-xl border border-white flex flex-col items-center justify-center">
            <span className="font-heading text-xs font-black uppercase text-brand-600">Special Promo</span>
            <span className="font-heading text-2xl font-black text-slate-800 leading-none mt-1">Up to 60% OFF</span>
          </div>
        </div>
      </section>

      {/* 📦 Value Guarantees Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-zinc-100 shadow-soft">
          <div className="p-3 rounded-xl bg-brand-50 text-brand-600 shrink-0">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">Free Shipping</h3>
            <p className="text-xs text-slate-400 font-bold">On all orders over ₹1,000</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-zinc-100 shadow-soft">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
            <RotateCcw className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">Easy Returns</h3>
            <p className="text-xs text-slate-400 font-bold">30 days return guarantee</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-zinc-100 shadow-soft">
          <div className="p-3 rounded-xl bg-amber-50 text-amber-600 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">Secure Checkout</h3>
            <p className="text-xs text-slate-400 font-bold">100% verified encrypted pay</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-zinc-100 shadow-soft">
          <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">24/7 Premium Support</h3>
            <p className="text-xs text-slate-400 font-bold">Dedicated support agents</p>
          </div>
        </div>
      </section>

      {/* ⚡ Trending Products Section */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-zinc-200/50 pb-4">
          <div className="text-left">
            <h2 className="font-heading text-2xl font-black text-slate-900">Trending Products</h2>
            <p className="text-xs text-slate-400 font-bold mt-0.5 font-heading">Our highest rated items, selected just for you</p>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-1.5 text-sm font-black text-brand-600 hover:text-brand-700 transition-colors group"
          >
            Explore All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((key) => (
              <CardSkeleton key={key} />
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-zinc-50 border border-zinc-200/30 text-slate-400 font-semibold text-sm">
            No products found. Please seed your database records.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default Home;
