'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart, useCartActions } from '@/store/hooks';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/Toast/ToastContext';

export default function Cart() {
  const { cartItems, isOpen, cartItemCount, cartTotal } = useCart();
  const { closeCart, removeFromCart, updateQuantity, addToCart } =
    useCartActions();
  const { showToast } = useToast();
  const cartRef = useRef<HTMLDivElement>(null);

  // Test function to add a dummy item
  const addTestItem = () => {
    const testItem = {
      id: 'test-' + Date.now(),
      documentId: 'test-doc-' + Date.now(),
      productName: 'Test Product',
      productPrice: 29.99,
      productImage: 'https://via.placeholder.com/150',
      size: 'M',
      quantity: 1,
      maxQuantity: 10,
    };
    addToCart(testItem);
    showToast('Test product added to cart!', 'success');
  };

  // Close cart on ESC key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  // Close cart on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        closeCart();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, closeCart]);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleQuantityChange = (
    documentId: string,
    size: string,
    newQuantity: number,
  ) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      updateQuantity(documentId, size, newQuantity);
    }
  };

  const handleRemoveItem = (documentId: string, size: string) => {
    removeFromCart(documentId, size);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all p-2 sm:p-4">
      <div
        ref={cartRef}
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl max-h-[95vh] sm:max-h-[90vh] flex flex-col animate-slideIn"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3 sm:p-4 lg:p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-medium">
                  {cartItemCount > 99 ? '99+' : cartItemCount}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
              Shopping Cart
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center">
              <ShoppingBag className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mb-3 sm:mb-4" />
              <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1 sm:mb-2">
                Your cart is empty
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
                Add some products to get started
              </p>
              <div className="space-y-2 sm:space-y-3 w-full">
                <button
                  onClick={closeCart}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={addTestItem}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Test - Add Dummy Item
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.documentId}-${item.size}`}
                  className="flex gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  {/* Product Image */}
                  <div className="relative w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 48px, (max-width: 1024px) 64px, 80px"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm lg:text-base font-medium text-gray-900 truncate">
                          {item.productName}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-500 mt-0.5 sm:mt-1">
                          Size: {item.size}
                        </p>
                        <p className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 mt-0.5 sm:mt-1">
                          {formatPrice(item.productPrice)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() =>
                          handleRemoveItem(item.documentId, item.size)
                        }
                        className="p-1 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors ml-1 sm:ml-2 flex-shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.documentId,
                              item.size,
                              item.quantity - 1,
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="p-1 sm:p-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>

                        <span className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm lg:text-base font-medium text-gray-900 min-w-[1.5rem] sm:min-w-[2rem] text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleQuantityChange(
                              item.documentId,
                              item.size,
                              item.quantity + 1,
                            )
                          }
                          disabled={item.quantity >= item.maxQuantity}
                          className="p-1 sm:p-1.5 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900">
                        {formatPrice(item.productPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-3 sm:p-4 lg:p-6">
            {/* Subtotal */}
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <span className="text-sm sm:text-base lg:text-lg font-medium text-gray-900">
                Subtotal
              </span>
              <span className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                {formatPrice(cartTotal)}
              </span>
            </div>

            {/* Shipping Info */}
            <div className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 p-2 sm:p-3 bg-gray-50 rounded-lg">
              <p>Free shipping on orders over $50</p>
              {cartTotal < 50 && (
                <p className="mt-1">
                  Add {formatPrice(50 - cartTotal)} more for free shipping
                </p>
              )}
            </div>

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 sm:py-3 lg:py-4 px-4 sm:px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
            </Link>

            {/* Continue Shopping */}
            <button
              onClick={closeCart}
              className="w-full mt-2 sm:mt-3 text-gray-600 hover:text-gray-900 font-medium py-2 sm:py-2.5 px-4 sm:px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm sm:text-base"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
