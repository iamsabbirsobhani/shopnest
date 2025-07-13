'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useCart, useCartActions } from '@/store/hooks';
import { ShoppingBag } from 'lucide-react';

export default function CartButton() {
  const { cartItemCount } = useCart();
  const { openCart } = useCartActions();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState<
    'center' | 'left' | 'right'
  >('center');

  const updateTooltipPosition = () => {
    if (!buttonRef.current || !tooltipRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    // Calculate if tooltip would overflow
    const tooltipWidth = tooltipRect.width;
    const buttonCenter = buttonRect.left + buttonRect.width / 2;
    const tooltipLeft = buttonCenter - tooltipWidth / 2;
    const tooltipRight = buttonCenter + tooltipWidth / 2;

    if (tooltipRight > viewportWidth - 10) {
      setTooltipPosition('left');
    } else if (tooltipLeft < 10) {
      setTooltipPosition('right');
    } else {
      setTooltipPosition('center');
    }
  };

  useEffect(() => {
    updateTooltipPosition();
    window.addEventListener('resize', updateTooltipPosition);
    return () => window.removeEventListener('resize', updateTooltipPosition);
  }, [cartItemCount]);

  return (
    <button
      ref={buttonRef}
      onClick={openCart}
      className="relative p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors group focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      aria-label="Open shopping cart"
      onMouseEnter={updateTooltipPosition}
    >
      <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-700 group-hover:text-gray-900 transition-colors" />

      {/* Cart Badge */}
      {cartItemCount > 0 && (
        <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 md:-top-2 md:-right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-medium animate-bounce">
          {cartItemCount > 99 ? '99+' : cartItemCount}
        </span>
      )}

      {/* Tooltip - Responsive positioning */}
      <div
        ref={tooltipRef}
        className={`absolute bottom-full mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 hidden sm:block tooltip-responsive ${
          tooltipPosition === 'left'
            ? 'left-auto right-0 transform-none'
            : tooltipPosition === 'right'
            ? 'left-0 right-auto transform-none'
            : 'left-1/2 transform -translate-x-1/2'
        }`}
        data-position={tooltipPosition}
      >
        Shopping Cart ({cartItemCount} items)
      </div>
    </button>
  );
}
