'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import Image from 'next/image';
import AddToCartButton from '@/components/AddToCartButton';
import { Product } from '@/types';

interface QuickViewModalProps {
  open: boolean;
  onClose: () => void;
  imgUrl: string;
  title: string;
  price: number;
  allImages?: string[]; // Array of all product images
  product: Product;
}

export default function QuickViewModal({
  open,
  onClose,
  imgUrl,
  title,
  price,
  allImages = [],
  product,
}: QuickViewModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoading, setImageLoading] = useState(true);
  const [thumbnailLoading, setThumbnailLoading] = useState<{
    [key: number]: boolean;
  }>({});
  const [magnifier, setMagnifier] = useState<{
    show: boolean;
    x: number;
    y: number;
    imageRect: {
      left: number;
      top: number;
      width: number;
      height: number;
    } | null;
  }>({
    show: false,
    x: 0,
    y: 0,
    imageRect: null,
  });
  // Add state for selected size
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);
  // Add state for full product data
  const [fullProductData, setFullProductData] = useState<Product | null>(null);
  const [loadingFullProduct, setLoadingFullProduct] = useState(false);

  // Function to fetch full product data
  const fetchFullProductData = async () => {
    if (loadingFullProduct || fullProductData) return;

    setLoadingFullProduct(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/products/${product.id}/`,
        {
          cache: 'no-store',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        },
      );

      if (response.ok) {
        const fullProduct = await response.json();
        setFullProductData(fullProduct);
      }
    } catch (error) {
      // Silently handle error - fallback to available images
    } finally {
      setLoadingFullProduct(false);
    }
  };

  // Use allImages if provided, otherwise use single imgUrl - wrapped in useMemo
  const images = useMemo(() => {
    // Try multiple sources for images
    let imageList: string[] = [];

    // Priority: fullProductData.images > allImages > product.images > primary_image > imgUrl
    if (fullProductData?.images && fullProductData.images.length > 0) {
      imageList = fullProductData.images
        .map((img) => img.image_url)
        .filter((url) => url);
    } else if (allImages.length > 0) {
      imageList = allImages;
    } else if (product.images && product.images.length > 0) {
      imageList = product.images
        .map((img) => img.image_url)
        .filter((url) => url);
    } else if (product.primary_image?.image_url) {
      imageList = [product.primary_image.image_url];
    } else if (imgUrl) {
      imageList = [imgUrl];
    }

    // Ensure we always have at least one image
    if (imageList.length === 0 && imgUrl) {
      imageList = [imgUrl];
    }

    return imageList;
  }, [allImages, imgUrl, product.images, fullProductData]);

  const currentImage = (
    images[currentImageIndex] ||
    images[0] ||
    imgUrl ||
    ''
  ).trim();

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  // Focus trap
  useEffect(() => {
    if (open && modalRef.current) {
      modalRef.current.focus();
    }
  }, [open]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  // Reset image index and loading states when modal opens
  useEffect(() => {
    if (open) {
      setCurrentImageIndex(0);
      setImageLoading(true);
      // Initialize all thumbnails as loading
      const initialThumbnailLoading: { [key: number]: boolean } = {};
      images.forEach((_, index) => {
        initialThumbnailLoading[index] = true;
      });
      setThumbnailLoading(initialThumbnailLoading);

      // Fetch full product data if we don't have all images
      if (
        allImages.length <= 1 &&
        (!product.images || product.images.length <= 1)
      ) {
        fetchFullProductData();
      }
    }
  }, [open, images, allImages.length, product.images]);

  // Ensure currentImageIndex is within bounds
  useEffect(() => {
    if (currentImageIndex >= images.length && images.length > 0) {
      setCurrentImageIndex(0);
    }
  }, [currentImageIndex, images.length]);

  // Reset loading state when image changes
  useEffect(() => {
    setImageLoading(true);
  }, [currentImageIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Check if mouse is within the image bounds (with 40px margin for rectangle)
    const isWithinImage =
      mouseX >= rect.left + 40 &&
      mouseX <= rect.right - 40 &&
      mouseY >= rect.top + 40 &&
      mouseY <= rect.bottom - 40;

    if (isWithinImage) {
      // Calculate the position within the image (0-100%) for the rectangle center
      const x = ((mouseX - rect.left) / rect.width) * 100;
      const y = ((mouseY - rect.top) / rect.height) * 100;

      setMagnifier({
        show: true,
        x,
        y,
        imageRect: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        },
      });
    } else {
      setMagnifier((prev) => ({ ...prev, show: false }));
    }
  };

  const handleMouseLeave = () => {
    setMagnifier((prev) => ({ ...prev, show: false }));
  };

  const handleImageChange = (index: number) => {
    setCurrentImageIndex(index);
    setImageLoading(true);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleThumbnailLoad = (index: number) => {
    setThumbnailLoading((prev) => ({ ...prev, [index]: false }));
  };

  const handleThumbnailClick = (index: number) => {
    handleImageChange(index);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all p-2 sm:p-4">
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-sm sm:max-w-md lg:max-w-2xl xl:max-w-4xl mx-2 sm:mx-0 animate-fadeIn overflow-hidden"
        role="dialog"
        aria-modal="true"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-gray-600 hover:text-gray-900 transition-colors z-20"
          aria-label="Close quick view"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal content */}
        <div className="flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className="w-full lg:w-2/3 p-3 sm:p-4 lg:p-6">
            <div className="space-y-3 sm:space-y-4">
              {/* Main Image with Zoom */}
              <div className="relative">
                <div
                  className="relative w-full aspect-square max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] rounded-lg overflow-hidden bg-gray-50 cursor-crosshair"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Skeleton Loading for Main Image */}
                  {imageLoading && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg">
                      <div className="flex items-center justify-center h-full">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-gray-300 border-t-green-600 rounded-full animate-spin"></div>
                      </div>
                    </div>
                  )}

                  {currentImage && currentImage !== '' ? (
                    <Image
                      src={currentImage}
                      alt={`${title} - Image ${currentImageIndex + 1}`}
                      fill
                      className={`object-contain transition-opacity duration-300 ${
                        imageLoading ? 'opacity-0' : 'opacity-100'
                      }`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority={false}
                      onLoad={handleImageLoad}
                      onError={() => setImageLoading(false)}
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
                </div>

                {/* Dotted Rectangle Overlay */}
                {magnifier.show && !imageLoading && (
                  <div
                    className="fixed border-2 border-dashed border-blue-500 bg-blue-500 bg-opacity-10 pointer-events-none z-[10001]"
                    style={{
                      left: `${
                        magnifier.imageRect!.left +
                        (magnifier.x / 100) * magnifier.imageRect!.width -
                        40
                      }px`,
                      top: `${
                        magnifier.imageRect!.top +
                        (magnifier.y / 100) * magnifier.imageRect!.height -
                        40
                      }px`,
                      width: '80px',
                      height: '80px',
                    }}
                  />
                )}

                {/* Magnifier Window */}
                {magnifier.show && magnifier.imageRect && !imageLoading && (
                  <div
                    className="fixed w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] lg:w-[300px] lg:h-[300px] border border-gray-300 bg-white shadow-lg rounded overflow-hidden z-[10002] pointer-events-none"
                    style={{
                      left: (() => {
                        const rightEdge =
                          magnifier.imageRect!.left +
                          magnifier.imageRect!.width +
                          20;
                        const windowWidth = window.innerWidth;
                        const magnifierWidth =
                          window.innerWidth < 640
                            ? 200
                            : window.innerWidth < 1024
                            ? 250
                            : 300;

                        if (rightEdge + magnifierWidth > windowWidth) {
                          return `${
                            magnifier.imageRect!.left - magnifierWidth - 20
                          }px`;
                        }
                        return `${rightEdge}px`;
                      })(),
                      top: '20px',
                    }}
                  >
                    <div
                      className="w-full h-full bg-cover bg-no-repeat"
                      style={{
                        backgroundImage: `url(${currentImage})`,
                        backgroundPosition: `${magnifier.x}% ${magnifier.y}%`,
                        backgroundSize: '400%',
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Thumbnail Carousel */}
              {images.length > 0 && (
                <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2">
                  {images
                    .filter((img) => img && img.trim() !== '')
                    .map((image, index) => (
                      <button
                        key={index}
                        onClick={() => handleThumbnailClick(index)}
                        className={`flex-shrink-0 relative w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          currentImageIndex === index
                            ? 'border-green-500 scale-105'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {/* Skeleton Loading for Thumbnails */}
                        {thumbnailLoading[index] && (
                          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg">
                            <div className="flex items-center justify-center h-full">
                              <div className="w-4 h-4 sm:w-6 sm:h-6 border-2 border-gray-300 border-t-green-600 rounded-full animate-spin"></div>
                            </div>
                          </div>
                        )}

                        {image && image.trim() !== '' ? (
                          <Image
                            src={image}
                            alt={`${title} thumbnail ${index + 1}`}
                            fill
                            className={`object-cover transition-opacity duration-300 ${
                              thumbnailLoading[index]
                                ? 'opacity-0'
                                : 'opacity-100'
                            }`}
                            sizes="(max-width: 640px) 48px, 64px"
                            priority={false}
                            onLoad={() => handleThumbnailLoad(index)}
                            onError={() => handleThumbnailLoad(index)}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-100">
                            <svg
                              className="w-6 h-6 text-gray-400"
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
                      </button>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info Section */}
          <div className="w-full lg:w-1/3 p-3 sm:p-4 lg:p-6 lg:border-l lg:border-gray-200">
            <div className="space-y-3 sm:space-y-4">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 line-clamp-2">
                {title}
              </h2>

              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                  ${price}
                </span>
                <span className="text-base sm:text-lg lg:text-xl text-gray-500 line-through">
                  ${Math.round(price * 1.2)}
                </span>
                <span className="text-xs sm:text-sm bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                  -20%
                </span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-gray-500">
                  (24 reviews)
                </span>
              </div>

              {/* Size Selection */}
              <div className="mb-3 sm:mb-4">
                <label className="block text-sm sm:text-base font-semibold text-gray-900 mb-2 sm:mb-3">
                  Select Size
                </label>
                <div className="flex gap-1.5">
                  {(product.sizes ?? []).map((size) => {
                    // Extract size name before hyphen (e.g., "3XL" from "3XL - Chest")
                    const sizeDisplay = size.size.split('-')[0].trim();

                    return (
                      <button
                        key={size.id}
                        type="button"
                        disabled={
                          !size.is_available || size.stock_quantity === 0
                        }
                        onClick={() =>
                          size.is_available && size.stock_quantity > 0
                            ? setSelectedSizeId(size.id.toString())
                            : null
                        }
                        className={`w-7 h-7 flex items-center justify-center rounded-md border-2 text-xs font-semibold transition-all
                          ${
                            selectedSizeId === size.id.toString()
                              ? 'border-green-600 bg-green-50 text-green-700'
                              : 'border-gray-300 bg-white text-gray-700'
                          }
                          ${
                            !size.is_available || size.stock_quantity === 0
                              ? 'opacity-50 cursor-not-allowed'
                              : 'hover:border-green-500 hover:bg-green-50'
                          }
                        `}
                        aria-label={size.size}
                      >
                        {sizeDisplay}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Add to Cart Button */}
              <AddToCartButton
                product={product}
                selectedSizeId={selectedSizeId}
                className="mb-0"
              />

              <div className="text-xs sm:text-sm text-gray-500 text-center">
                Hover over the image to zoom
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
