'use client';

import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import QuickViewModal from './QuickViewModal';
import AddToCartButton from '@/components/AddToCartButton';
import { ProductImage } from '@/types';

export default function ProductCard({
  imgUrl,
  title,
  price,
  documentId,
  allImages = [],
  product,
  inventories = [],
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
}) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [showSizeSelector, setShowSizeSelector] = useState(false);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    setImageError(true);
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const toggleSizeSelector = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowSizeSelector(!showSizeSelector);
  };

  return (
    <>
      <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-100 hover:border-gray-200">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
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
            className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-200 shadow-sm hover:shadow-md opacity-0 group-hover:opacity-100 z-10"
          >
            <svg
              className={`w-4 h-4 transition-colors duration-200 ${
                isWishlisted
                  ? 'text-red-500 fill-current'
                  : 'text-gray-600 hover:text-red-500'
              }`}
              fill={isWishlisted ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
              />
            </svg>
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
        <div className="p-3 sm:p-4">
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

          {/* Size Selector Toggle */}
          <button
            onClick={toggleSizeSelector}
            className="w-full flex items-center justify-between p-2 sm:p-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors duration-200 text-sm font-medium text-gray-700 mb-3"
          >
            <span>Select Size</span>
            {showSizeSelector ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            )}
          </button>

          {/* Size Selector Accordion */}
          {showSizeSelector && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-2 gap-2">
                {inventories.map((inventory) => (
                  <button
                    key={inventory.id}
                    disabled={inventory.quantity === 0}
                    className={`p-2 rounded-lg border-2 text-xs font-medium transition-all ${
                      inventory.quantity > 0
                        ? 'border-gray-300 hover:border-gray-400 text-gray-700 hover:bg-gray-100'
                        : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-xs">{inventory.size.sizeName}</div>
                      <div className="text-xs mt-0.5">
                        {inventory.quantity > 0
                          ? `${inventory.quantity} left`
                          : 'Out of stock'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart Button */}
          <AddToCartButton
            product={product}
            inventories={inventories}
            className="mb-0"
          />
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
    </>
  );
}
