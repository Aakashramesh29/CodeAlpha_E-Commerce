import React, { createContext, useState, useEffect, useContext, useCallback, useMemo } from 'react';
import API from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const { addToast } = useToast();

  const [cart, setCart] = useState({ items: [] });
  const [wishlist, setWishlist] = useState({ products: [] });
  const [loading, setLoading] = useState(false);

  // Initialize guest cart/wishlist from localStorage
  const loadGuestData = useCallback(() => {
    const localCart = localStorage.getItem('shopzy_guest_cart');
    const localWishlist = localStorage.getItem('shopzy_guest_wishlist');

    setCart(localCart ? JSON.parse(localCart) : { items: [] });
    setWishlist(localWishlist ? JSON.parse(localWishlist) : { products: [] });
  }, []);

  // Fetch authenticated cart and wishlist from DB
  const loadUserData = useCallback(async () => {
    setLoading(true);
    try {
      const cartRes = await API.get('/cart');
      if (cartRes.data.success) {
        setCart(cartRes.data.cart);
      }

      const wishlistRes = await API.get('/wishlist');
      if (wishlistRes.data.success) {
        setWishlist(wishlistRes.data.wishlist);
      }
    } catch (error) {
      console.error('Error fetching cart/wishlist database logs:', error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Sync state changes on auth state modifications
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      loadGuestData();
    }
  }, [user, loadUserData, loadGuestData]);

  // Sync guest cart to localStorage
  useEffect(() => {
    if (!user) {
      localStorage.setItem('shopzy_guest_cart', JSON.stringify(cart));
    }
  }, [cart, user]);

  // Sync guest wishlist to localStorage
  useEffect(() => {
    if (!user) {
      localStorage.setItem('shopzy_guest_wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  // @desc Add Item to Cart
  const addToCart = async (product, quantity = 1) => {
    if (user) {
      try {
        const { data } = await API.post('/cart', { productId: product._id, quantity });
        if (data.success) {
          setCart(data.cart);
          addToast(`Added "${product.name}" to your cart!`, 'success');
        }
      } catch (error) {
        const msg = error.response?.data?.message || 'Failed to add item to cart.';
        addToast(msg, 'error');
      }
    } else {
      // Guest logic
      setCart((prev) => {
        const updatedItems = [...prev.items];
        const existIndex = updatedItems.findIndex(item => item.product._id === product._id);

        if (existIndex > -1) {
          updatedItems[existIndex].quantity += quantity;
        } else {
          updatedItems.push({ product, quantity });
        }

        addToast(`Added "${product.name}" to guest cart!`, 'success');
        return { ...prev, items: updatedItems };
      });
    }
  };

  // @desc Update Cart Quantity
  const updateCartQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    if (user) {
      try {
        const { data } = await API.put('/cart', { productId, quantity });
        if (data.success) {
          setCart(data.cart);
        }
      } catch (error) {
        const msg = error.response?.data?.message || 'Failed to update quantity.';
        addToast(msg, 'error');
      }
    } else {
      // Guest logic
      setCart((prev) => {
        const updatedItems = prev.items.map(item => 
          item.product._id === productId ? { ...item, quantity } : item
        );
        return { ...prev, items: updatedItems };
      });
    }
  };

  // @desc Remove Item from Cart
  const removeFromCart = async (productId, productName = '') => {
    if (user) {
      try {
        const { data } = await API.delete(`/cart/${productId}`);
        if (data.success) {
          setCart(data.cart);
          addToast(`Removed item from cart.`, 'warning');
        }
      } catch (error) {
        const msg = error.response?.data?.message || 'Failed to remove item.';
        addToast(msg, 'error');
      }
    } else {
      // Guest logic
      setCart((prev) => {
        const updatedItems = prev.items.filter(item => item.product._id !== productId);
        addToast(`Removed item from guest cart.`, 'warning');
        return { ...prev, items: updatedItems };
      });
    }
  };

  // @desc Clear Cart completely
  const clearCart = async () => {
    setCart({ items: [] });
    if (!user) {
      localStorage.removeItem('shopzy_guest_cart');
    }
  };

  // @desc Wishlist Operations (Toggle Bookmarks)
  const toggleWishlist = async (product) => {
    const isWishlisted = wishlist.products.some(p => p._id === product._id);

    if (user) {
      try {
        if (isWishlisted) {
          const { data } = await API.delete(`/wishlist/${product._id}`);
          if (data.success) {
            setWishlist(data.wishlist);
            addToast(`Removed "${product.name}" from wishlist.`, 'info');
          }
        } else {
          const { data } = await API.post('/wishlist', { productId: product._id });
          if (data.success) {
            setWishlist(data.wishlist);
            addToast(`Saved "${product.name}" to wishlist!`, 'success');
          }
        }
      } catch (error) {
        addToast('Wishlist syncing failed.', 'error');
      }
    } else {
      // Guest logic
      setWishlist((prev) => {
        let updatedProducts;
        if (isWishlisted) {
          updatedProducts = prev.products.filter(p => p._id !== product._id);
          addToast(`Removed "${product.name}" from guest wishlist.`, 'info');
        } else {
          updatedProducts = [...prev.products, product];
          addToast(`Saved "${product.name}" to guest wishlist!`, 'success');
        }
        return { ...prev, products: updatedProducts };
      });
    }
  };

  // Computed Cart Metrics using useMemo
  const cartMetrics = useMemo(() => {
    const count = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.items.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);
    const tax = subtotal * 0.08; // 8% tax rate
    const shipping = subtotal > 100 || count === 0 ? 0 : 9.99; // Free shipping over $100
    const total = subtotal + tax + shipping;

    return { count, subtotal, tax, shipping, total };
  }, [cart]);

  return (
    <CartContext.Provider value={{
      cart,
      wishlist,
      loading,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist: (productId) => wishlist.products.some(p => p._id === productId),
      cartCount: cartMetrics.count,
      cartSubtotal: cartMetrics.subtotal,
      cartTax: cartMetrics.tax,
      cartShipping: cartMetrics.shipping,
      cartTotal: cartMetrics.total,
      wishlistCount: wishlist.products.length,
      refreshCartAndWishlist: loadUserData
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
