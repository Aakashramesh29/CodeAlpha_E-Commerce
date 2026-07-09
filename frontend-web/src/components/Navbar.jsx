import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown, LogOut, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount, wishlistCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/products');
    }
  };

  const handleLogoutClick = () => {
    logout();
    navigate('/');
    setIsProfileDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[50] w-full glass border-b border-zinc-200/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-violet-400 flex items-center justify-center text-white shadow-md shadow-brand-500/10 group-hover:scale-105 transition-transform duration-300">
                <ShoppingBag className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-heading text-2xl font-bold tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                Shopzy
              </span>
            </Link>
          </div>

          {/* Centered Search Bar */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="hidden md:flex flex-1 max-w-md relative group items-center"
          >
            <input
              type="text"
              placeholder="Search premium products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-100/70 hover:bg-zinc-100 focus:bg-white text-slate-800 text-sm font-medium pl-4 pr-10 py-2.5 rounded-xl border border-transparent focus:border-brand-500/20 focus:outline-none shadow-soft transition-all duration-300"
            />
            <button 
              type="submit" 
              className="absolute right-3 text-slate-400 hover:text-brand-600 transition-colors p-1"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Desktop Controls */}
          <div className="hidden lg:flex items-center gap-6">
            <Link 
              to="/products" 
              className={`text-sm font-semibold transition-colors duration-200 ${
                location.pathname === '/products' ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
              }`}
            >
              Explore Products
            </Link>

            {/* Wishlist Link */}
            <Link 
              to="/wishlist" 
              className="relative p-2.5 rounded-xl bg-zinc-100/50 hover:bg-zinc-100 text-slate-600 hover:text-brand-600 transition-all duration-300"
            >
              <Heart className="w-5 h-5 stroke-[2]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-brand-600 text-white font-heading text-[10px] font-bold flex items-center justify-center border border-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link 
              to="/cart" 
              className="relative p-2.5 rounded-xl bg-zinc-100/50 hover:bg-zinc-100 text-slate-600 hover:text-brand-600 transition-all duration-300"
            >
              <ShoppingCart className="w-5 h-5 stroke-[2]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-emerald-500 text-white font-heading text-[10px] font-bold flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Profile / Account Dropdown */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 pl-3 pr-2.5 rounded-xl hover:bg-zinc-100/70 border border-zinc-200/20 hover:border-zinc-200/50 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-heading text-sm font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-bold text-slate-700">{user.name.split(' ')[0]}</span>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>

                  {/* Dropdown Box */}
                  {isProfileDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setIsProfileDropdownOpen(false)}
                      />
                      <div className="absolute right-0 mt-2.5 w-52 rounded-2xl border border-zinc-200/60 shadow-xl bg-white p-2 z-50 flex flex-col gap-0.5 animate-fade-in pointer-events-auto">
                        {user.role === 'admin' && (
                          <Link
                            to="/admin"
                            onClick={() => setIsProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
                          >
                            <LayoutDashboard className="w-4.5 h-4.5" />
                            Admin Console
                          </Link>
                        )}
                        <Link
                          to="/profile"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-zinc-50 transition-colors"
                        >
                          <User className="w-4.5 h-4.5" />
                          My Dashboard
                        </Link>
                        <button
                          onClick={handleLogoutClick}
                          className="flex items-center gap-2.5 w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors mt-1 border-t border-zinc-100 pt-2"
                        >
                          <LogOut className="w-4.5 h-4.5" />
                          Log Out
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md transition-all duration-300 hover:scale-[1.02]"
                >
                  <User className="w-4 h-4" />
                  Sign In
                </Link>
              )}
            </div>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="flex items-center lg:hidden gap-3">
            <form onSubmit={handleSearchSubmit} className="relative max-w-[150px] sm:max-w-xs flex items-center">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-100 text-xs font-semibold pl-3 pr-8 py-2 rounded-xl focus:outline-none border border-transparent focus:border-brand-500/20"
              />
              <button type="submit" className="absolute right-2 text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-slate-700 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden animate-slide-down border-t border-zinc-200/40 bg-white/95 backdrop-blur-lg px-4 pt-2 pb-6 flex flex-col gap-4 shadow-lg">
          <Link 
            to="/products"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-slate-700 font-bold hover:text-brand-600"
          >
            <span>Browse Products</span>
          </Link>
          <Link 
            to="/wishlist"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-slate-700 font-bold hover:text-brand-600"
          >
            <span>My Wishlist</span>
            {wishlistCount > 0 && <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-700 text-xs font-black">{wishlistCount}</span>}
          </Link>
          <Link 
            to="/cart"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between py-2 text-slate-700 font-bold hover:text-brand-600"
          >
            <span>My Cart</span>
            {cartCount > 0 && <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">{cartCount}</span>}
          </Link>

          <hr className="border-zinc-200/60 my-1" />

          {user ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                </div>
              </div>
              
              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-brand-50 hover:bg-brand-100 text-brand-700 text-sm font-bold py-2.5 rounded-xl transition-all"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Console
                </Link>
              )}

              <Link
                to="/profile"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-zinc-100 hover:bg-zinc-200 text-slate-700 text-sm font-bold py-2.5 rounded-xl transition-all"
              >
                <User className="w-4 h-4" />
                My Dashboard
              </Link>

              <button
                onClick={handleLogoutClick}
                className="flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-bold py-2.5 rounded-xl transition-all"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-900 text-white text-sm font-bold py-3 rounded-xl shadow-md transition-all"
            >
              <User className="w-4 h-4" />
              Sign In to Account
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
