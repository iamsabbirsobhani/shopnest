'use client';

import React, { useEffect, useState } from 'react';
import { Check, X, ShoppingCart } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  message,
  type,
  isVisible,
  onClose,
  duration = 3000,
}: ToastProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setTimeout(onClose, 300); // Wait for animation to complete
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  const getToastStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />;
      case 'error':
        return <X className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />;
      case 'info':
        return <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />;
      default:
        return <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />;
    }
  };

  return (
    <div className="fixed top-2 right-2 sm:top-4 sm:right-4 z-50 w-full max-w-sm sm:max-w-md">
      <div
        className={`
          flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border shadow-lg
          transform transition-all duration-300 ease-in-out
          ${getToastStyles()}
          ${
            isAnimating
              ? 'translate-x-0 opacity-100'
              : 'translate-x-full opacity-0'
          }
        `}
      >
        {getIcon()}
        <p className="text-xs sm:text-sm font-medium flex-1 leading-tight">
          {message}
        </p>
        <button
          onClick={() => {
            setIsAnimating(false);
            setTimeout(onClose, 300);
          }}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 p-1"
        >
          <X className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
}
