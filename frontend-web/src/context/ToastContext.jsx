import React, { createContext, useState, useContext, useCallback } from 'react';
import { CheckCircle, AlertTriangle, Info, XCircle, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Math.random().toString(36).substring(2, 9);
    
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, [removeToast]);

  // Visual helper mapping toast types to designs
  const getToastStyles = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-50 border-emerald-100',
          text: 'text-emerald-800',
          icon: <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
        };
      case 'error':
        return {
          bg: 'bg-red-50 border-red-100',
          text: 'text-red-800',
          icon: <XCircle className="w-5 h-5 text-red-500 shrink-0" />
        };
      case 'warning':
        return {
          bg: 'bg-amber-50 border-amber-100',
          text: 'text-amber-800',
          icon: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
        };
      case 'info':
      default:
        return {
          bg: 'bg-indigo-50 border-indigo-100',
          text: 'text-indigo-800',
          icon: <Info className="w-5 h-5 text-brand-500 shrink-0" />
        };
    }
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      
      {/* Toast Portal Container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => {
          const styles = getToastStyles(toast.type);
          return (
            <div
              key={toast.id}
              className={`flex items-start gap-3 p-4 rounded-xl border shadow-premium glass pointer-events-auto animate-slide-in relative overflow-hidden transition-all duration-300 ${styles.bg}`}
            >
              {styles.icon}
              <div className="flex-1 mr-4">
                <p className={`text-sm font-medium ${styles.text}`}>{toast.message}</p>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-0.5 rounded-lg hover:bg-white/40 absolute top-3 right-3"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
