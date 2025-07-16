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
            {/* Image Section with Carousel */}
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-6">
              <ProductImageViewer product={product.data} />

              {/* Quick Stats Overlay - Positioned to avoid thumbnails */}
              <div className="absolute top-4 left-4 z-10 hidden lg:block">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-gray-900">
                      {quickStats.soldToday}
                    </span>
                    <span className="text-gray-600">sold today</span>
                  </div>
                </div>
              </div>

              {/* Mobile Quick Stats - Positioned at bottom to avoid thumbnails */}
              <div className="absolute bottom-4 left-4 z-10 lg:hidden">
                <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-gray-900">
                      {quickStats.soldToday}
                    </span>
                    <span className="text-gray-600">sold today</span>
                  </div>
                </div>
              </div>

              {/* Discount Badge - Positioned to avoid thumbnails */}
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  -{discountPercentage}% OFF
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

                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
                      <Share2 className="w-5 h-5" />
                      <span>Share</span>
                    </button>
                  </div>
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
