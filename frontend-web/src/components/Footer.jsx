import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, CreditCard, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-zinc-200/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <ShoppingBag className="w-4.5 h-4.5" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-slate-900">
                Shopzy
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs font-medium">
              Discover and select premium products designed to elevate your everyday routines. Speed, elegance, and quality.
            </p>
            <div className="flex items-center gap-3 mt-1 text-slate-400">
              <a href="#" className="p-2 rounded-lg bg-zinc-100 hover:bg-brand-50 hover:text-brand-600 transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-zinc-100 hover:bg-brand-50 hover:text-brand-600 transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-zinc-100 hover:bg-brand-50 hover:text-brand-600 transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Browse */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">Shop Categories</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/products?category=Electronics" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Electronics</Link>
              <Link to="/products?category=Fashion" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Fashion</Link>
              <Link to="/products?category=Home%20%26%20Living" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Home & Living</Link>
              <Link to="/products?category=Beauty" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Beauty & Cosmetics</Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">Customer Support</h4>
            <div className="flex flex-col gap-2.5">
              <a href="#" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Track Orders</a>
              <a href="#" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Return & Refund Policy</a>
              <a href="#" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Frequently Asked Questions</a>
              <a href="#" className="text-sm font-semibold text-slate-500 hover:text-brand-600 transition-colors">Contact Support</a>
            </div>
          </div>

          {/* Secure Assurances */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">Guarantees</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-800">100% Safe Payments</h5>
                  <p className="text-[11px] font-semibold text-slate-400">Secure AES-256 encryptions</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-50 text-brand-600">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-800">Free Express Delivery</h5>
                  <p className="text-[11px] font-semibold text-slate-400">On all cart values over $100</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <hr className="border-zinc-200/60 my-6" />

        {/* Base Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs font-semibold">
            © {new Date().getFullYear()} Shopzy E-Commerce Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400">
            <a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-brand-600 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
