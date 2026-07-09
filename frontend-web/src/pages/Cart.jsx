import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, Lock, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';

const Cart = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartCount,
    cartSubtotal,
    cartTax,
    cartShipping,
    cartTotal
  } = useCart();

  const navigate = useNavigate();

  const handleDecreaseQuantity = (productId, currentQty) => {
    if (currentQty > 1) {
      updateCartQuantity(productId, currentQty - 1);
    }
  };

  const handleIncreaseQuantity = (productId, currentQty, stock) => {
    if (currentQty < stock) {
      updateCartQuantity(productId, currentQty + 1);
    }
  };

  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  if (cartCount === 0) {
    return (
      <div className="py-16 text-center max-w-xl mx-auto flex flex-col items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-zinc-100 flex items-center justify-center text-slate-400 shadow-sm border border-zinc-150">
          <ShoppingCart className="w-10 h-10" />
        </div>
        <div>
          <h2 className="font-heading text-2xl font-black text-slate-800">Your shopping cart is empty</h2>
          <p className="text-sm text-slate-400 font-bold mt-1.5 leading-relaxed">
            Looks like you haven't added any premium products yet. Take a look at our latest collections!
          </p>
        </div>
        <Link
          to="/products"
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md mt-2"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 py-6 pb-16 text-left">
      
      {/* Page Title Header */}
      <div className="border-b border-zinc-200/50 pb-5">
        <h1 className="font-heading text-2xl sm:text-3xl font-black text-slate-900">Your Shopping Cart</h1>
        <p className="text-xs text-slate-400 font-bold mt-1 font-heading">
          Review your items and proceed secure checkout
        </p>
      </div>

      {/* Main 2-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="flex gap-4 p-4 rounded-2xl bg-white border border-zinc-200/50 shadow-soft hover:border-zinc-300 transition-colors"
            >
              {/* Product Photo */}
              <Link to={`/products/${item.product._id}`} className="w-20 sm:w-24 aspect-square rounded-xl overflow-hidden bg-zinc-50 shrink-0 border border-zinc-100">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              {/* Product Details Block */}
              <div className="flex-1 flex flex-col justify-between py-0.5 gap-2">
                <div className="flex flex-col sm:flex-row items-start sm:justify-between gap-1.5">
                  <div className="text-left max-w-sm">
                    <span className="text-[10px] font-black tracking-wide uppercase text-slate-400 leading-none">
                      {item.product.category}
                    </span>
                    <Link to={`/products/${item.product._id}`} className="block mt-0.5">
                      <h3 className="text-sm font-bold text-slate-800 hover:text-brand-600 transition-colors leading-snug line-clamp-1">
                        {item.product.name}
                      </h3>
                    </Link>
                  </div>
                  <p className="text-base font-black text-slate-900 self-start sm:self-center leading-none">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>

                {/* Quantity Controls & Remove Trigger */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center border border-zinc-200 rounded-xl bg-zinc-50 p-0.5 shadow-sm scale-95 origin-left">
                    <button
                      onClick={() => handleDecreaseQuantity(item.product._id, item.quantity)}
                      className="p-1.5 rounded-lg hover:bg-white text-slate-500 disabled:text-slate-300 transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-heading font-black text-xs text-slate-700">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleIncreaseQuantity(item.product._id, item.quantity, item.product.stock)}
                      className="p-1.5 rounded-lg hover:bg-white text-slate-500 disabled:text-slate-300 transition-colors"
                      disabled={item.quantity >= item.product.stock}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product._id, item.product.name)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Cost Summary Panel */}
        <aside className="w-full bg-white border border-zinc-200/50 p-6 rounded-2xl shadow-soft flex flex-col gap-5 sticky top-24">
          <h3 className="font-heading text-sm font-black uppercase text-slate-900 border-b border-zinc-100 pb-3">
            Pricing Summary
          </h3>

          <div className="flex flex-col gap-3 font-semibold text-sm">
            <div className="flex items-center justify-between text-slate-500">
              <span>Items Total ({cartCount})</span>
              <span>{formatCurrency(cartSubtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Estimated Tax (8%)</span>
              <span>{formatCurrency(cartTax)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Est. Shipping Fees</span>
              <span>{cartShipping === 0 ? 'FREE' : formatCurrency(cartShipping)}</span>
            </div>
            {cartShipping > 0 && (
              <span className="text-[10px] text-brand-600 font-bold self-start mt-[-2px]">
                Add {formatCurrency(1000 - cartSubtotal)} more for complimentary shipping!
              </span>
            )}
          </div>

          <hr className="border-zinc-100" />

          <div className="flex items-center justify-between text-slate-800">
            <span className="font-heading font-black text-sm uppercase">Total Due</span>
            <span className="text-lg font-black text-brand-700">
              {formatCurrency(cartTotal)}
            </span>
          </div>

          <button
            onClick={handleProceedToCheckout}
            className="w-full h-12 flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-500/10 active:scale-95 transition-all duration-300 mt-2"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Secure Assurances Footer */}
          <div className="flex flex-col gap-2.5 mt-2 bg-zinc-50 border border-zinc-150 p-3 rounded-xl">
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>SSL Encryption protected connections</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
              <ShieldAlert className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Full item return coverage included</span>
            </div>
          </div>
        </aside>

      </div>

    </div>
  );
};

export default Cart;
