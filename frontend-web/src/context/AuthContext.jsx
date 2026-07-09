import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import API from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('shopzy_token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await API.get('/auth/profile');
      if (data.success) {
        setUser(data);
      } else {
        localStorage.removeItem('shopzy_token');
        setUser(null);
      }
    } catch (err) {
      console.error('Error fetching user profile:', err.message);
      localStorage.removeItem('shopzy_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const { data } = await API.post('/auth/login', { email, password });
      
      if (data.success) {
        localStorage.setItem('shopzy_token', data.token);
        setUser(data);
        addToast(`Welcome back, ${data.name}!`, 'success');
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Authentication failed. Please verify credentials.';
      addToast(msg, 'error');
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    try {
      setLoading(true);
      const { data } = await API.post('/auth/register', { name, email, password });

      if (data.success) {
        localStorage.setItem('shopzy_token', data.token);
        setUser(data);
        addToast(`Account created successfully! Welcome, ${data.name}!`, 'success');
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Account registration failed.';
      addToast(msg, 'error');
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('shopzy_token');
    setUser(null);
    addToast('Logged out successfully.', 'info');
  };

  const addAddress = async (addressData) => {
    try {
      const { data } = await API.post('/auth/address', addressData);
      if (data.success) {
        setUser(prev => ({ ...prev, addresses: data.addresses }));
        addToast('Delivery address saved successfully!', 'success');
        return { success: true };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to save address.';
      addToast(msg, 'error');
      return { success: false, message: msg };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, addAddress, reloadProfile: loadUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
