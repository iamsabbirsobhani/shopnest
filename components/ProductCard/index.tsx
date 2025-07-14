'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import QuickViewModal from './QuickViewModal';
import AddToCartButton from '@/components/AddToCartButton';
import { ProductImage } from '@/types';
import { ChevronDown, X, Heart } from 'lucide-react';

interface FavoriteItem {
  documentId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  addedAt: string;
}

export default function ProductCard({
  imgUrl,
  title,
  price,
  documentId,
  allImages = [],
  product,
  inventories = [],
  viewMode = 'grid',
}: {
  imgUrl: string;
  title: string;
  price: number;
  documentId: string;
  allImages?: string[];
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
  viewMode?: 'grid' | 'list';
}) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToFavorites, setIsAddingToFavorites] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);
  const [showAllSizes, setShowAllSizes] = useState(false);

  // Check if item is in favorites on component mount
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const isInFavorites = favorites.some(
      (item: FavoriteItem) => item.documentId === documentId,
    );
    setIsWishlisted(isInFavorites);
  }, [documentId]);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  const toggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAddingToFavorites) return;

    setIsAddingToFavorites(true);

    try {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

      if (isWishlisted) {
        // Remove from favorites
        const updatedFavorites = favorites.filter(
          (item: FavoriteItem) => item.documentId !== documentId,
        );
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setIsWishlisted(false);

        // Show removal toast
        showToast('Removed from favorites', 'info');
      } else {
        // Add to favorites
        const newFavorite: FavoriteItem = {
          documentId,
          productName: title,
          productPrice: price,
          productImage: imgUrl,
          addedAt: new Date().toISOString(),
        };

        const updatedFavorites = [...favorites, newFavorite];
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setIsWishlisted(true);

        // Show success toast
        showToast('Added to favorites! ❤️', 'success');
      }

      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event('favoritesChanged'));
    } catch (error) {
      console.error('Error updating favorites:', error);
      showToast('Failed to update favorites', 'error');
    } finally {
      setIsAddingToFavorites(false);
    }
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-4 py-2 rounded-lg text-white font-medium shadow-lg transform translate-x-full transition-transform duration-300 ${
      type === 'success'
        ? 'bg-green-500'
        : type === 'error'
        ? 'bg-red-500'
        : 'bg-blue-500'
    }`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
      toast.style.transform = 'translateX(full)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  };

  return (
    <>
      <div
        className={`group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-100 hover:border-gray-200 ${
          viewMode === 'list' ? 'flex' : ''
        }`}
      >
        {/* Image Container */}
        <div
          className={`relative overflow-hidden bg-gray-50 ${
            viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'aspect-[3/4]'
          }`}
        >
          {imageLoading && (
            <div className="w-full h-full bg-gray-200 animate-pulse rounded-none" />
          )}

          {!imageError ? (
            <Image
              src={imgUrl}
              alt={title}
              fill
              className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              }`}
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              onLoad={handleImageLoad}
              onError={handleImageError}
              priority={false}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={toggleWishlist}
            disabled={isAddingToFavorites}
            className={`absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-200 shadow-sm hover:shadow-md opacity-0 group-hover:opacity-100 z-10 ${
              isAddingToFavorites ? 'cursor-not-allowed' : ''
            }`}
          >
            {isAddingToFavorites ? (
              <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Heart
                className={`w-4 h-4 transition-all duration-200 ${
                  isWishlisted
                    ? 'text-red-500 fill-current scale-110'
                    : 'text-gray-600 hover:text-red-500 hover:scale-110'
                }`}
              />
            )}
          </button>

          {/* Quick View Button */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
            <button
              className="bg-white text-gray-900 px-4 py-2 rounded-full font-medium text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 shadow-lg hover:shadow-xl z-10"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setQuickViewOpen(true);
              }}
              tabIndex={0}
            >
              Quick View
            </button>
          </div>

          {/* Sale Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              SALE
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className={`${viewMode === 'list' ? 'flex-1 p-6' : 'p-3 sm:p-4'}`}>
          {viewMode === 'list' ? (
            /* List View Layout */
            <div className="flex flex-col h-full">
              {/* Top Row - Title and Price */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 pr-4">
                  <Link
                    href={`/product/details/${documentId}`}
                    className="block group/title"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 group-hover/title:text-green-700 transition-colors duration-200 leading-tight hover:underline">
                      {title}
                    </h3>
                  </Link>

                  {/* Rating and Reviews */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">(24 reviews)</span>
                    <span className="text-sm text-green-600 font-medium">
                      In Stock
                    </span>
                  </div>
                </div>

                {/* Price Section */}
                <div className="text-right">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-gray-900">
                      ${price}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      ${Math.round(price * 1.2)}
                    </span>
                  </div>
                  <span className="inline-block bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-medium">
                    -20% OFF
                  </span>
                </div>
              </div>

              {/* Middle Row - Sizes and Features */}
              <div className="flex items-center gap-6 mb-4">
                {/* Available Sizes */}
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    Sizes:
                  </span>
                  <div className="flex gap-1">
                    {inventories.slice(0, 6).map((inventory) => {
                      const sizeDisplay = inventory.size.sizeName
                        .split('-')[0]
                        .trim();
                      return (
                        <span
                          key={inventory.id}
                          className={`px-2 py-1 text-xs font-medium rounded ${
                            inventory.quantity > 0
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-400'
                          }`}
                        >
                          {sizeDisplay}
                        </span>
                      );
                    })}
                    {inventories.length > 6 && (
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                        +{inventories.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-sm text-green-600">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Free Shipping
                  </span>
                  <span className="flex items-center gap-1 text-sm text-blue-600">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Easy Returns
                  </span>
                </div>
              </div>

              {/* Bottom Row - Actions */}
              <div className="flex items-center gap-3 mt-auto">
                <div className="flex-1">
                  <AddToCartButton
                    product={product}
                    inventories={inventories}
                    selectedSizeId={selectedSizeId}
                    showQuantitySelection={false}
                    className="w-full"
                  />
                </div>
                <Link
                  href={`/product/details/${documentId}`}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                >
                  View Details
                </Link>
              </div>
            </div>
          ) : (
            /* Grid View Layout (Original) */
            <>
              {/* Product Title - Clickable Link */}
              <Link
                href={`/product/details/${documentId}`}
                className="block group/title"
              >
                <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-1 line-clamp-2 group-hover:text-green-600 group-hover/title:text-green-700 transition-colors duration-200 leading-tight hover:underline">
                  {title}
                </h3>
              </Link>

              {/* Price Section */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-lg sm:text-xl font-bold text-gray-900">
                  ${price}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${Math.round(price * 1.2)}
                </span>
                <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
                  -20%
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-3 h-3 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-500">(24)</span>
              </div>

              {/* Size Rectangles */}
              <div className="relative mb-3">
                <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
                  {inventories.map((inventory) => {
                    // Extract size name before hyphen (e.g., "3XL" from "3XL - Chest")
                    const sizeDisplay = inventory.size.sizeName
                      .split('-')[0]
                      .trim();

                    return (
                      <button
                        key={inventory.id}
                        type="button"
                        disabled={inventory.quantity === 0}
                        onClick={() =>
                          inventory.quantity > 0
                            ? setSelectedSizeId(inventory.size.id)
                            : null
                        }
                        className={`flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-md border-2 text-xs font-semibold transition-all
                          ${
                            selectedSizeId === inventory.size.id
                              ? 'border-green-600 bg-green-50 text-green-700'
                              : 'border-gray-300 bg-white text-gray-700'
                          }
                          ${
                            inventory.quantity === 0
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:border-green-500 hover:bg-green-50'
                          }
                        `}
                        aria-label={inventory.size.sizeName}
                      >
                        {sizeDisplay}
                      </button>
                    );
                  })}
                </div>

                {/* Gradient fade indicators */}
                <div className="absolute left-0 top-0 bottom-1 w-4 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-1 w-4 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

                {/* View All Sizes Button */}
                {inventories.length > 6 && (
                  <button
                    onClick={() => setShowAllSizes(true)}
                    className="absolute -top-1 -right-1 bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium transition-colors duration-200 flex items-center gap-1"
                  >
                    <span>View All</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Add to Cart Button */}
              <AddToCartButton
                product={product}
                inventories={inventories}
                selectedSizeId={selectedSizeId}
                showQuantitySelection={false}
                className="mb-0"
              />
            </>
          )}
        </div>

        {/* Hover Overlay for additional info */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
        imgUrl={imgUrl}
        title={title}
        price={price}
        allImages={allImages}
        product={product}
        inventories={inventories}
      />

      {/* All Sizes Modal */}
      {showAllSizes && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Select Size
              </h3>
              <button
                onClick={() => setShowAllSizes(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Sizes Grid */}
            <div className="p-4 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-4 gap-3">
                {inventories.map((inventory) => {
                  const sizeDisplay = inventory.size.sizeName
                    .split('-')[0]
                    .trim();
                  const isSelected = selectedSizeId === inventory.size.id;
                  const isOutOfStock = inventory.quantity === 0;

                  return (
                    <button
                      key={inventory.id}
                      onClick={() => {
                        if (!isOutOfStock) {
                          setSelectedSizeId(inventory.size.id);
                          setShowAllSizes(false);
                        }
                      }}
                      disabled={isOutOfStock}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        isSelected
                          ? 'border-green-600 bg-green-50 text-green-700'
                          : isOutOfStock
                          ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-green-500 hover:bg-green-50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-semibold">{sizeDisplay}</div>
                        {isOutOfStock && (
                          <div className="text-xs text-gray-400 mt-1">
                            Out of Stock
                          </div>
                        )}
                        {!isOutOfStock && inventory.quantity <= 5 && (
                          <div className="text-xs text-orange-600 mt-1">
                            Only {inventory.quantity} left
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowAllSizes(false)}
                className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
