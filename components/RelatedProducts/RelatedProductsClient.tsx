'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { ProductImage } from '@/types';
import { Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface RelatedProductsClientProps {
  currentProductType: string;
  currentProductGender: string;
  currentProductId: string;
}

interface RelatedProduct {
  id: string;
  documentId: string;
  productName: string;
  productPrice: number;
  productImages: ProductImage[];
  inventories: Array<{
    id: string;
    size: { sizeName: string; id: string };
    quantity: number;
  }>;
}

export default function RelatedProductsClient({
  currentProductType,
  currentProductGender,
  currentProductId,
}: RelatedProductsClientProps) {
  const [relatedProducts, setRelatedProducts] = useState<RelatedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);

        // Build gender filter for related products
        let genderFilter = '';

        if (currentProductGender === 'Male') {
          // For Male category, show products tagged as Male OR Unisex
          genderFilter = `&filters[product_gender][GenderName][$in][0]=Male&filters[product_gender][GenderName][$in][1]=Unisex`;
        } else if (currentProductGender === 'Female') {
          // For Female category, show products tagged as Female OR Unisex
          genderFilter = `&filters[product_gender][GenderName][$in][0]=Female&filters[product_gender][GenderName][$in][1]=Unisex`;
        } else {
          // For Unisex category, show only Unisex products
          genderFilter = `&filters[product_gender][GenderName][$eq]=Unisex`;
        }

        // Fetch related products
        const productsResponse = await fetch(
          `https://apistorehub.azurewebsites.net/api/products?sort=productName&filters[product_type][productTypeName][$eq]=${currentProductType}${genderFilter}&populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
        );
        const productsData = await productsResponse.json();

        // Fetch inventories for each product
        const productsWithInventories = await Promise.all(
          productsData.data.map(
            async (product: {
              id: string;
              documentId: string;
              productName: string;
              productPrice: number;
              productImages: ProductImage[];
            }) => {
              const inventoriesResponse = await fetch(
                `https://apistorehub.azurewebsites.net/api/inventories?filters[product][documentId][$eq]=${product.documentId}&populate=*`,
              );
              const inventoriesData = await inventoriesResponse.json();

              return {
                ...product,
                inventories: inventoriesData.data || [],
              };
            },
          ),
        );

        // Filter out the current product and limit to 5 products
        const filteredProducts = productsWithInventories
          .filter((product) => product.documentId !== currentProductId)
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
                  product.productImages[1]?.formats?.small?.url ||
                  product.productImages[0]?.formats?.small?.url ||
                  ''
                }
                title={product.productName}
                price={product.productPrice}
                documentId={product.documentId}
                allImages={product.productImages.map(
                  (img: ProductImage) => img.formats?.small?.url || img.url,
                )}
                product={{
                  id: product.id,
                  documentId: product.documentId,
                  productName: product.productName,
                  productPrice: product.productPrice,
                  productImages: product.productImages,
                }}
                inventories={product.inventories}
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
