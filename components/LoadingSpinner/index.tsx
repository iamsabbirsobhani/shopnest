'use client';

import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function LoadingSpinner({
  size = 'md',
  className = '',
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        {/* Outer ring with animated gradient */}
        <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-gradient-shift animate-spin-slow">
          <div className="absolute inset-0.5 rounded-full bg-white"></div>
        </div>

        {/* Inner gradient circle with pulse */}
        <div className="absolute inset-1 rounded-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-gradient-shift animate-pulse"></div>

        {/* Center dot with ping effect */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-r from-green-400 to-blue-500 animate-ping"></div>
      </div>
    </div>
  );
}

// Full page loading overlay
export function PageLoadingOverlay() {
  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" className="mb-6" />
        <div className="space-y-2">
          <p className="text-lg font-semibold text-gray-800">Loading...</p>
          <div className="w-32 h-1 bg-gray-200 rounded-full overflow-hidden mx-auto">
            <div className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-gradient-shift"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Route transition loading bar - moves from left to right
export function RouteLoadingSpinner() {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-gray-100 z-50 overflow-hidden">
      <div className="h-full bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-loading-bar"></div>
    </div>
  );
}

// Compact loading spinner for buttons
export function ButtonLoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-4 h-4 relative">
        <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-green-400 to-blue-500 animate-gradient-shift animate-spin-slow">
          <div className="absolute inset-0.5 rounded-full bg-white"></div>
        </div>
      </div>
    </div>
  );
}
