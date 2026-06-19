import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col space-y-3 max-w-sm w-full">
        {toasts.map((toast) => {
          let bgColor = 'bg-blue-500';
          let icon = <Info className="text-white" size={20} />;

          if (toast.type === 'success') {
            bgColor = 'bg-successColor';
            icon = <CheckCircle className="text-white" size={20} />;
          } else if (toast.type === 'error') {
            bgColor = 'bg-red-600';
            icon = <AlertCircle className="text-white" size={20} />;
          }

          return (
            <div
              key={toast.id}
              className={`flex items-center justify-between p-4 rounded-lg shadow-xl text-white font-body text-sm transform transition-all duration-300 translate-y-0 ${bgColor}`}
            >
              <div className="flex items-center space-x-3">
                {icon}
                <span>{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 hover:opacity-80 transition-opacity"
              >
                <X size={16} />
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
