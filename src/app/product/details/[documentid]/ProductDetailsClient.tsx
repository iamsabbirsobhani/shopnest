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

function ProductDetailsClient({
  product,
  inventories,
}: {
  product: ProductResponse;
  inventories: InventoryResponse;
}) {
  const [selectedSizeId, setSelectedSizeId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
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

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Image Section with Carousel */}
            <div className="relative bg-gray-50 p-6">
              <ProductImageViewer product={product.data} />
            </div>

            {/* Product Info Section */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="space-y-6 sm:space-y-8">
                {/* Product Title */}
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                    {product.data[0].productName}
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600">
                    Premium quality product with modern design
                  </p>
                </div>

                {/* Price Section */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                    ${product.data[0].productPrice}
                  </span>
                  <span className="text-lg sm:text-xl lg:text-2xl text-gray-500 line-through">
                    ${Math.round(product.data[0].productPrice * 1.2)}
                  </span>
                  <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-semibold">
                    -20%
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm sm:text-base text-gray-600">
                    (24 reviews)
                  </span>
                  <span className="text-sm sm:text-base text-green-600 font-medium">
                    In Stock
                  </span>
                </div>

                {/* Size Selection */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm sm:text-base font-semibold text-gray-900">
                      Select Size
                    </label>
                    <button className="text-xs sm:text-sm text-green-600 hover:text-green-700 font-medium transition-colors">
                      Size Guide
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {inventories.data.map((inventory: Inventory) => {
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
                          className={`w-10 h-10 flex items-center justify-center rounded-lg border-2 text-sm font-semibold transition-all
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
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                  <AddToCartButton
                    product={product.data[0]}
                    inventories={inventories.data}
                    selectedSizeId={selectedSizeId}
                  />

                  <div className="flex gap-3">
                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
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
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                      <span>Wishlist</span>
                    </button>

                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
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
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                        />
                      </svg>
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg
                        className="w-5 h-5 text-green-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                      <span>Free shipping on orders over $50</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg
                        className="w-5 h-5 text-green-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      <span>Secure payment & data protection</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <svg
                        className="w-5 h-5 text-green-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      <span>30-day easy returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Accordion */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 sm:p-8">
            <AccordionGroup
              sx={{
                maxWidth: '100%',
                '--AccordionPanel-padding': '0px',
              }}
            >
              <Accordion defaultExpanded>
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900">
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
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900">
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
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900">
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
                <AccordionSummary className="text-lg sm:text-xl font-semibold text-gray-900">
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
