'use client';

import React, { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
} from '@mui/joy';
import AddToCartButton from '@/components/AddToCartButton';
import ProductImageViewer from '@/components/ProductImageViewer';
import RelatedProductsClient from '@/components/RelatedProducts/RelatedProductsClient';
import Breadcrumb from '@/components/Breadcrumb';
import ProductReviews from '@/components/ProductReviews';
import { ProductResponse, InventoryResponse, Inventory } from '@/types';
import { useToast } from '@/components/Toast/ToastContext';
import {
  Star,
  Truck,
  Shield,
  RotateCcw,
  Heart,
  Share2,
  Eye,
  Clock,
  Award,
  CheckCircle,
  TrendingUp,
  ShoppingBag,
} from 'lucide-react';

function ProductDetailsClient({
  product,
  inventories,
}: {
  product: ProductResponse;
  inventories: InventoryResponse;
}) {
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const { showToast } = useToast();

  // Calculate discount percentage
  const originalPrice = Math.round(product.data[0].productPrice * 1.2);
  const discountPercentage = Math.round(
    ((originalPrice - product.data[0].productPrice) / originalPrice) * 100,
  );

  // Mock data for enhanced features
  const productHighlights = [
    'Premium quality fabric',
    'Perfect fit guarantee',
    'Sustainable materials',
    'Easy care instructions',
  ];

  const quickStats = {
    soldToday: 47,
    totalReviews: 1247,
    averageRating: 4.8,
    returnRate: '98%',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: 'Products', href: '/products' },
              {
                label: product.data[0]?.product_gender?.GenderName || 'All',
                href: `/products/${
                  product.data[0]?.product_gender?.GenderName?.toLowerCase() ||
                  'all'
                }`,
              },
              {
                label:
                  product.data[0]?.product_type?.productTypeName || 'Category',
                href: `/products/${
                  product.data[0]?.product_gender?.GenderName?.toLowerCase() ||
                  'all'
                }/${
                  product.data[0]?.product_type?.productTypeName?.toLowerCase() ||
                  'category'
                }`,
              },
              {
                label:
                  product.data[0].productName.length > 25
                    ? `${product.data[0].productName.substring(0, 25)}...`
                    : product.data[0].productName,
              },
            ]}
          />
        </div>

        {/* Enhanced Product Hero Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Image Section with Carousel - Sticky on Desktop */}
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6 lg:sticky lg:top-4 lg:self-start">
              {/* Enhanced Quick Stats Tag */}
              <div className="absolute top-4 left-4 z-10">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-lg border-2 border-white/20 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    <span>{quickStats.soldToday}</span>
                    <span className="opacity-90">sold today</span>
                  </div>
                </div>
              </div>

              {/* Enhanced Discount Badge */}
              <div className="absolute top-2 right-4 z-10">
                <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-4 py-2 rounded-full shadow-lg border-2 border-white/20 backdrop-blur-sm transform hover:scale-105 transition-transform duration-200">
                  <div className="flex items-center gap-1 text-sm font-bold">
                    <span className="text-lg">🔥</span>
                    <span>-{discountPercentage}%</span>
                    <span className="opacity-90">OFF</span>
                  </div>
                </div>
              </div>

              {/* Carousel with top padding to accommodate tags */}
              <div className="pt-20">
                <ProductImageViewer product={product.data} />
              </div>

              {/* Product Highlights & Quick Info Section - Under carousel only */}
              <div className="mt-6 bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 rounded-xl border border-emerald-200">
                <div className="p-4 sm:p-6">
                  <div className="grid grid-cols-2 gap-3">
                    {/* Quick Info 1 */}
                    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/50 hover:bg-white/80 transition-all duration-300 group">
                      <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-xs">
                          Fast Shipping
                        </div>
                        <div className="text-xs text-gray-600">2-3 days</div>
                      </div>
                    </div>

                    {/* Quick Info 2 */}
                    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/50 hover:bg-white/80 transition-all duration-300 group">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-xs">
                          Quality
                        </div>
                        <div className="text-xs text-gray-600">Premium</div>
                      </div>
                    </div>

                    {/* Quick Info 3 */}
                    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/50 hover:bg-white/80 transition-all duration-300 group">
                      <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-xs">
                          Perfect Fit
                        </div>
                        <div className="text-xs text-gray-600">True size</div>
                      </div>
                    </div>

                    {/* Quick Info 4 */}
                    <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-white/50 hover:bg-white/80 transition-all duration-300 group">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                          />
                        </svg>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-xs">
                          Best Price
                        </div>
                        <div className="text-xs text-gray-600">Guaranteed</div>
                      </div>
                    </div>
                  </div>

                  {/* Product Tags */}
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
                      🔥 Trending
                    </span>
                    <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
                      ⭐ Top Rated
                    </span>
                    <span className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-medium shadow-md">
                      💎 Premium
                    </span>
                  </div>
                </div>

                {/* Live Activity Feed */}
                <div className="mt-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      Live Activity
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                          S
                        </div>
                        <span className="text-gray-700">
                          Sarah from{' '}
                          <span className="font-medium">New York</span> just
                          purchased this
                        </span>
                        <span className="text-gray-500">2m ago</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                          M
                        </div>
                        <span className="text-gray-700">
                          Mike from{' '}
                          <span className="font-medium">California</span> added
                          to cart
                        </span>
                        <span className="text-gray-500">5m ago</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                          L
                        </div>
                        <span className="text-gray-700">
                          Lisa from <span className="font-medium">Texas</span>{' '}
                          left a 5-star review
                        </span>
                        <span className="text-gray-500">8m ago</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stock Status & Urgency */}
                <div className="mt-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                        <Clock className="w-4 h-4 text-red-600" />
                        Limited Stock
                      </h3>
                      <span className="text-xs text-red-600 font-medium">
                        🔥 Hot Item
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          Available Stock
                        </span>
                        <span className="text-sm font-bold text-gray-900">
                          12 units
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-red-500 to-pink-600 h-2 rounded-full"
                          style={{ width: '25%' }}
                        ></div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-red-600">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        <span>Only 3 left in your size!</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Highlights Grid */}
                <div className="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200">
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                      <Award className="w-4 h-4 text-indigo-600" />
                      Key Features
                    </h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Breathable fabric</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">Wrinkle-resistant</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">
                          Quick-dry material
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <CheckCircle className="w-3 h-3 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">UV protection</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Satisfaction */}
                <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                      <Star className="w-4 h-4 text-green-600" />
                      Customer Satisfaction
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          Overall Rating
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-gray-900">
                            4.8
                          </span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3 h-3 ${
                                  star <= 4
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          Would recommend
                        </span>
                        <span className="text-sm font-bold text-green-600">
                          98%
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-600">
                          Return rate
                        </span>
                        <span className="text-sm font-bold text-green-600">
                          2%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Product Info Section */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="space-y-6 sm:space-y-8">
                {/* Product Title with Category Badge */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {product.data[0]?.product_type?.productTypeName}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {product.data[0]?.product_gender?.GenderName}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                    {product.data[0].productName}
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    Premium quality product with modern design and exceptional
                    comfort
                  </p>
                </div>

                {/* Enhanced Price Section */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-100">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                      ${product.data[0].productPrice}
                    </span>
                    <span className="text-lg sm:text-xl lg:text-2xl text-gray-500 line-through">
                      ${originalPrice}
                    </span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Save ${originalPrice - product.data[0].productPrice}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    💰 Limited time offer - Ends soon!
                  </p>
                </div>

                {/* Enhanced Rating & Social Proof */}
                <div className="bg-white rounded-xl p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-5 h-5 ${
                              star <= Math.round(quickStats.averageRating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">
                          {quickStats.averageRating}
                        </span>
                        <span className="text-sm text-gray-600">
                          ({quickStats.totalReviews} reviews)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Verified Purchase
                      </span>
                    </div>
                  </div>

                  {/* Quick Stats Row */}
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-gray-900">
                        {quickStats.soldToday}
                      </div>
                      <div className="text-xs text-gray-600">Sold Today</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">
                        {quickStats.returnRate}
                      </div>
                      <div className="text-xs text-gray-600">
                        Happy Customers
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">
                        4.8★
                      </div>
                      <div className="text-xs text-gray-600">
                        Average Rating
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Highlights */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    Why Choose This Product?
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {productHighlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enhanced Size Selection */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm sm:text-base font-semibold text-gray-900">
                      Select Size
                    </label>
                    <button className="text-xs sm:text-sm text-green-600 hover:text-green-700 font-medium transition-colors flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {inventories.data.map((inventory: Inventory) => {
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
                          className={`px-4 py-3 flex items-center justify-center rounded-xl border-2 text-sm font-semibold transition-all duration-200
                            ${
                              selectedSizeId === inventory.size.id
                                ? 'border-green-600 bg-green-50 text-green-700 shadow-lg scale-105'
                                : 'border-gray-300 bg-white text-gray-700 hover:border-green-500 hover:bg-green-50'
                            }
                            ${
                              inventory.quantity === 0
                                ? 'opacity-50 cursor-not-allowed'
                                : 'hover:shadow-md'
                            }
                          `}
                          aria-label={inventory.size.sizeName}
                        >
                          <span>{sizeDisplay}</span>
                          {inventory.quantity === 0 && (
                            <span className="ml-2 text-xs text-red-500">
                              Out of Stock
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="space-y-4">
                  <AddToCartButton
                    product={product.data[0]}
                    inventories={inventories.data}
                    selectedSizeId={selectedSizeId}
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsWishlisted(!isWishlisted)}
                      className={`flex-1 font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                        isWishlisted
                          ? 'bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isWishlisted ? 'fill-current' : ''
                        }`}
                      />
                      <span>{isWishlisted ? 'Wishlisted' : 'Wishlist'}</span>
                    </button>

                    <button
                      onClick={() => setShowShareOptions(!showShareOptions)}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      <Share2 className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                  </div>

                  {/* Social Media Share Options */}
                  {showShareOptions && (
                    <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-blue-600" />
                        Share this product
                      </h3>
                      <div className="grid grid-cols-4 gap-3">
                        {/* Facebook */}
                        <button
                          onClick={() => {
                            try {
                              const shareUrl = window.location.href;
                              const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                shareUrl,
                              )}`;
                              window.open(
                                facebookUrl,
                                '_blank',
                                'width=600,height=400',
                              );
                            } catch {
                              showToast(
                                'Failed to open Facebook share dialog',
                                'error',
                              );
                            }
                          }}
                          className="flex flex-col items-center gap-2 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          </svg>
                          <span className="text-xs font-medium">Facebook</span>
                        </button>

                        {/* Twitter/X */}
                        <button
                          onClick={() => {
                            try {
                              const text = `Check out this amazing ${product.data[0].productName} at Buy More!`;
                              const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                                text,
                              )}&url=${encodeURIComponent(
                                window.location.href,
                              )}`;
                              window.open(
                                url,
                                '_blank',
                                'width=600,height=400',
                              );
                            } catch {
                              showToast(
                                'Failed to open Twitter share dialog',
                                'error',
                              );
                            }
                          }}
                          className="flex flex-col items-center gap-2 p-3 bg-black hover:bg-gray-800 text-white rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                          <span className="text-xs font-medium">Twitter</span>
                        </button>

                        {/* WhatsApp */}
                        <button
                          onClick={() => {
                            try {
                              const text = `Check out this amazing ${product.data[0].productName} at Buy More!`;
                              const url = `https://wa.me/?text=${encodeURIComponent(
                                text + ' ' + window.location.href,
                              )}`;
                              window.open(url, '_blank');
                            } catch {
                              showToast(
                                'Failed to open WhatsApp share dialog',
                                'error',
                              );
                            }
                          }}
                          className="flex flex-col items-center gap-2 p-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                          </svg>
                          <span className="text-xs font-medium">WhatsApp</span>
                        </button>

                        {/* Copy Link */}
                        <button
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                window.location.href,
                              );
                              showToast('Link copied to clipboard!', 'success');
                            } catch {
                              showToast(
                                'Failed to copy link to clipboard',
                                'error',
                              );
                            }
                          }}
                          className="flex flex-col items-center gap-2 p-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                        >
                          <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="text-xs font-medium">Copy Link</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Trust Badges */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-100">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-600" />
                    Shop with Confidence
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Truck className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <span className="font-medium">
                          Free shipping on orders over $50
                        </span>
                        <p className="text-xs text-gray-500">
                          2-3 business days
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Shield className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <span className="font-medium">
                          Secure payment & data protection
                        </span>
                        <p className="text-xs text-gray-500">
                          256-bit SSL encryption
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <RotateCcw className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <span className="font-medium">30-day easy returns</span>
                        <p className="text-xs text-gray-500">
                          No questions asked
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-700">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <Clock className="w-4 h-4 text-orange-600" />
                      </div>
                      <div>
                        <span className="font-medium">
                          24/7 customer support
                        </span>
                        <p className="text-xs text-gray-500">
                          Live chat available
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Urgency Section */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-4 border border-red-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Limited Time Offer!
                      </p>
                      <p className="text-sm text-gray-600">
                        Only 12 items left in stock
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Product Details Accordion */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-green-600" />
              Product Information
            </h2>
            <AccordionGroup
              sx={{
                maxWidth: '100%',
                '--AccordionPanel-padding': '0px',
              }}
            >
              <Accordion defaultExpanded>
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-green-600 transition-colors">
                  Product Details
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        ProductDescriptions: { children: { text: string }[] }[];
                      }) => (
                        <div
                          key={product.id}
                          className="prose prose-gray max-w-none"
                        >
                          {product.ProductDescriptions.map(
                            (description: { children: { text: string }[] }) =>
                              description.children.map(
                                (child: { text: string }, index: number) => (
                                  <p
                                    key={index}
                                    className="text-sm sm:text-base text-gray-700 leading-relaxed mb-3"
                                  >
                                    {child.text}
                                  </p>
                                ),
                              ),
                          )}
                        </div>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-green-600 transition-colors">
                  Brand
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-4">
                    {product.data[0].productBrand.map(
                      (
                        brand: { id: string; children: { text: string }[] },
                        index: number,
                      ) => (
                        <p
                          key={index}
                          className="text-sm sm:text-base text-gray-700"
                        >
                          {brand.children.map(
                            (child: { text: string }, index: number) => (
                              <span key={index}>{child.text}</span>
                            ),
                          )}
                        </p>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-green-600 transition-colors">
                  Size & Fit
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        productSizeAndFit: {
                          children: { text: string }[];
                        }[];
                      }) => (
                        <ul
                          key={product.id}
                          className="list-disc list-inside space-y-2 text-sm sm:text-base text-gray-700"
                        >
                          {product.productSizeAndFit.map(
                            (sizeAndFit: { children: { text: string }[] }) =>
                              sizeAndFit.children.map(
                                (child: { text: string }, index: number) => (
                                  <li key={index}>{child.text}</li>
                                ),
                              ),
                          )}
                        </ul>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900 hover:text-green-600 transition-colors">
                  Care Instructions
                </AccordionSummary>
                <AccordionDetails>
                  <div className="pt-4">
                    {product.data.map(
                      (product: {
                        id: string;
                        documentId: string;
                        productName: string;
                        productPrice: number;
                        productLookAfterMe: {
                          children: { text: string }[];
                        }[];
                      }) => (
                        <p
                          key={product.id}
                          className="text-sm sm:text-base text-gray-700 leading-relaxed"
                        >
                          {product.productLookAfterMe.map(
                            (lookAfterMe: { children: { text: string }[] }) =>
                              lookAfterMe.children.map(
                                (child: { text: string }, index: number) => (
                                  <span key={index}>{child.text}</span>
                                ),
                              ),
                          )}
                        </p>
                      ),
                    )}
                  </div>
                </AccordionDetails>
              </Accordion>
            </AccordionGroup>
          </div>
        </div>
        {/* Modern Features & Benefits Section */}
        <div className="mt-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-sm border border-blue-200 overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Why Customers Love This Product
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Join thousands of satisfied customers who have made this their
                go-to choice
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Premium Quality
                </h3>
                <p className="text-sm text-gray-600">
                  Crafted with the finest materials for lasting durability and
                  comfort
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Fast Delivery
                </h3>
                <p className="text-sm text-gray-600">
                  Free shipping on orders over $50, delivered in 2-3 business
                  days
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Perfect Fit
                </h3>
                <p className="text-sm text-gray-600">
                  Designed with modern fit technology for ultimate comfort and
                  style
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/50 hover:shadow-lg transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Customer Support
                </h3>
                <p className="text-sm text-gray-600">
                  24/7 support team ready to help with any questions or concerns
                </p>
              </div>
            </div>

            {/* Social Proof Section */}
            <div className="mt-10 bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-white/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    50K+
                  </div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    4.9★
                  </div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    98%
                  </div>
                  <div className="text-sm text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span>Join the Trend - Order Now!</span>
              </div>
            </div>
          </div>
        </div>
        {/* Customer Reviews Section */}
        <div className="mt-8">
          <ProductReviews
            productId={product.data[0].documentId}
            productName={product.data[0].productName}
          />
        </div>

        {/* Related Products Section */}
        {product.data[0]?.product_type?.productTypeName &&
          product.data[0]?.product_gender?.GenderName && (
            <RelatedProductsClient
              currentProductType={product.data[0].product_type.productTypeName}
              currentProductGender={product.data[0].product_gender.GenderName}
              currentProductId={product.data[0].documentId}
            />
          )}
      </div>
    </div>
  );
}

export default ProductDetailsClient;
