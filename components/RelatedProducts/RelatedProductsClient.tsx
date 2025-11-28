'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { Product, ProductResponse } from '@/types';
import { Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface RelatedProductsClientProps {
  currentProductType: string;
  currentProductGender: string;
  currentProductId: string;
}

export default function RelatedProductsClient({
  currentProductType,
  currentProductGender,
  currentProductId,
}: RelatedProductsClientProps) {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);

        // Build gender filter for related products
        let genderFilter = '';

        if (currentProductGender.toLowerCase() === 'men') {
          // For men category, show products tagged as men OR unisex
          genderFilter = `&gender=men`;
        } else if (currentProductGender.toLowerCase() === 'women') {
          // For women category, show products tagged as women OR unisex
          genderFilter = `&gender=women`;
        } else {
          // For unisex category, show only unisex products
          genderFilter = `&gender=unisex`;
        }

        // Fetch related products using Next.js API
        // Use category ID instead of category_name - need to find category ID from name
        // For now, fetch by gender and filter client-side
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
        const productsResponse = await fetch(
          `${baseUrl}/api/products/?${genderFilter.substring(1)}&page_size=50`,
          {
            cache: 'no-store',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
          },
        );

        if (!productsResponse.ok) {
          throw new Error(
            `Failed to fetch products: ${productsResponse.status}`,
          );
        }

        const productsData: ProductResponse = await productsResponse.json();

        // Filter out the current product and filter by category if needed
        // Note: currentProductType might be a category name, so we filter client-side
        let filteredProducts = productsData.results || [];

        // Filter by category name if currentProductType is provided
        if (currentProductType) {
          filteredProducts = filteredProducts.filter(
            (product) =>
              product.category_name?.toLowerCase() ===
                currentProductType.toLowerCase() ||
              product.category?.toString() === currentProductType,
          );
        }

        // Filter out the current product and limit to 5 products
        filteredProducts = filteredProducts
          .filter((product) => product.id.toString() !== currentProductId)
          .slice(0, 5);

        setRelatedProducts(filteredProducts);
      } catch (error) {
        console.error('Error fetching related products:', error);
        setRelatedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (currentProductType && currentProductGender) {
      fetchRelatedProducts();
    }
  }, [currentProductType, currentProductGender, currentProductId]);

  if (loading) {
    return (
      <div className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              You might also like
            </h2>
            <p className="text-sm text-gray-600">
              Discover more amazing products
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl aspect-square mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 sm:p-8 border-b border-purple-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                You might also like
              </h2>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                Popular in {currentProductType}
              </p>
            </div>
          </div>
          <Link
            href={`/products/${currentProductGender.toLowerCase()}/${currentProductType.toLowerCase()}`}
            className="hidden sm:flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Products Grid */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6">
          {relatedProducts.map((product) => (
            <div key={product.id} className="group">
              <ProductCard
                imgUrl={
                  product.primary_image?.image_url ||
                  product.images?.[0]?.image_url ||
                  ''
                }
                title={product.name}
                price={parseFloat(product.price)}
                documentId={product.id.toString()}
                allImages={(product.images ?? []).map((img) => img.image_url)}
                product={product}
              />
            </div>
          ))}
        </div>

        {/* Enhanced Footer */}
        <div className="mt-8 text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border border-green-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Can&apos;t find what you&apos;re looking for?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Explore our complete collection of{' '}
              {currentProductType.toLowerCase()} for{' '}
              {currentProductGender.toLowerCase()}
            </p>
            <Link
              href={`/products/${currentProductGender.toLowerCase()}/${currentProductType.toLowerCase()}`}
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <span>Browse All {currentProductType}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
