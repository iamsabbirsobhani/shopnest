'use client';

import React from 'react';
import Image from 'next/image';
import { useCart, useCartActions } from '@/store/hooks';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

export default function SimpleCart() {
  const { cartItems, cartItemCount, cartTotal } = useCart();
  const { removeFromCart, updateQuantity } = useCartActions();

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

  if (cartItemCount === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <ShoppingBag className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">Your Cart</h2>
        </div>
        <div className="text-center py-8">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">Your Cart</h2>
          <span className="text-sm text-gray-500">({cartItemCount} items)</span>
        </div>
        {cartItems.length > 3 && (
          <div className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
            Scroll to see more
          </div>
        )}
      </div>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 hover:scrollbar-thumb-gray-400">
        {cartItems.map((item) => (
          <div
            key={`${item.documentId}-${item.size}`}
            className="flex gap-3 p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
          >
            {/* Product Image */}
            <div className="relative w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={item.productImage}
                alt={item.productName}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {item.productName}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Size: {item.size}
                  </p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">
                    {formatPrice(item.productPrice)}
                  </p>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => handleRemoveItem(item.documentId, item.size)}
                  className="p-1 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors ml-2 flex-shrink-0"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() =>
                      handleQuantityChange(
                        item.documentId,
                        item.size,
                        item.quantity - 1,
                      )
                    }
                    disabled={item.quantity <= 1}
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm font-medium text-gray-900 min-w-[2rem] text-center">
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
                    className="p-1 rounded-full hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  {formatPrice(item.productPrice * item.quantity)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-900">Subtotal</span>
          <span className="text-base font-bold text-gray-900">
            {formatPrice(cartTotal)}
          </span>
        </div>

        {/* Shipping Info */}
        <div className="text-xs text-gray-500 p-2 bg-gray-50 rounded-lg">
          <p>Free shipping on orders over $50</p>
          {cartTotal < 50 && (
            <p className="mt-1">
              Add {formatPrice(50 - cartTotal)} more for free shipping
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
