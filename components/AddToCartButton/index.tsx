'use client';

import React, { useState } from 'react';
import { useCartActions } from '@/store/hooks';
import { CartItem } from '@/store/reducers';
import { ShoppingCart, Check, AlertCircle } from 'lucide-react';
import { ProductImage } from '@/types';
import { useToast } from '@/components/Toast/ToastContext';

interface AddToCartButtonProps {
  product: {
    id: string;
    documentId: string;
    productName: string;
    productPrice: number;
    productImages: ProductImage[];
  };
  inventories: Array<{
    id: string;
    size: { sizeName: string; id: string };
    quantity: number;
  }>;
  selectedSizeId?: string | null;
  showQuantitySelection?: boolean;
  className?: string;
}

export default function AddToCartButton({
  product,
  inventories,
  selectedSizeId,
  showQuantitySelection = true,
  className = '',
}: AddToCartButtonProps) {
  const { addToCart } = useCartActions();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [error, setError] = useState('');

  const handleAddToCart = async () => {
    if (!selectedSizeId) {
      setError('Please select a size');
      showToast('Please select a size', 'error');
      return;
    }

    const inventory = inventories.find((inv) => inv.size.id === selectedSizeId);
    if (!inventory) {
      setError('Selected size not available');
      showToast('Selected size not available', 'error');
      return;
    }

    if (inventory.quantity < quantity) {
      setError(`Only ${inventory.quantity} items available in this size`);
      showToast(
        `Only ${inventory.quantity} items available in this size`,
        'error',
      );
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const cartItem: CartItem = {
        id: product.id,
        documentId: product.documentId,
        productName: product.productName,
        productPrice: product.productPrice,
        productImage: product.productImages[0]?.formats?.small?.url || '',
        size: inventory.size.sizeName,
        quantity,
        maxQuantity: Math.min(inventory.quantity, 10), // Max 10 items per size
      };

      addToCart(cartItem);

      // Show success toast
      showToast(`${product.productName} added to cart!`, 'success');

      // Change button state
      setIsAdded(true);

      // Reset form after success
      setTimeout(() => {
        setIsAdded(false);
        setQuantity(1);
      }, 3000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      setError('Failed to add item to cart');
      showToast('Failed to add item to cart', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className={`space-y-3 sm:space-y-4 ${className}`}>
      {/* Quantity Selection */}
      {showQuantitySelection && (
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">
            Quantity
          </label>
          <div className="flex items-center border border-gray-300 rounded-lg w-fit">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="p-1.5 sm:p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Decrease quantity"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            </button>

            <span className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm lg:text-base font-medium text-gray-900 min-w-[2.5rem] sm:min-w-[3rem] text-center">
              {quantity}
            </span>

            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 10}
              className="p-1.5 sm:p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Increase quantity"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 flex-shrink-0" />
          <span className="text-xs sm:text-sm text-red-700">{error}</span>
        </div>
      )}

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={
          isLoading || !selectedSizeId || inventories.length === 0 || isAdded
        }
        className={`w-full py-2.5 sm:py-3 lg:py-4 px-4 sm:px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 text-sm sm:text-base ${
          isAdded
            ? 'bg-green-600 text-white cursor-default'
            : isLoading || !selectedSizeId || inventories.length === 0
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md'
        }`}
      >
        {isLoading ? (
          <>
            <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs sm:text-sm">Adding...</span>
          </>
        ) : isAdded ? (
          <>
            <Check className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm">Added to Cart</span>
          </>
        ) : (
          <>
            <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm">Add to Cart</span>
          </>
        )}
      </button>
    </div>
  );
}
