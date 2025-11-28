'use client';

import React, { useEffect, useState } from 'react';
import ProductDetailsClient from './ProductDetailsClient';
import LoadingSpinner from '@/components/LoadingSpinner';

// Use Next.js API routes (relative path) instead of Django backend
const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';

interface ProductDetailsWrapperProps {
  productId: string;
}

const getProduct = async (productId: string) => {
  try {
    console.log('Fetching product with ID:', productId);
    console.log('Using base URL:', baseUrl);
    console.log('Full URL:', `${baseUrl}/api/products/${productId}/`);
    console.log('Environment:', process.env.NODE_ENV);
    console.log('Next.js version:', process.version);

    const response = await fetch(`${baseUrl}/api/products/${productId}/`, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    console.log('Response status:', response.status);
    console.log(
      'Response headers:',
      Object.fromEntries(response.headers.entries()),
    );

    if (!response.ok) {
      console.error('API Error:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('Error response body:', errorText);
      return null;
    }

    const responseData = await response.json();
    console.log('API Response:', responseData);

    // Handle both wrapped response format { success: true, data: product } and direct product
    const product = responseData.data || responseData;

    console.log('Product extracted:', product);
    console.log('Product fetched successfully:', product?.name);
    console.log('Product data:', product);
    console.log('Product type:', typeof product);
    console.log('Product is null:', product === null);
    console.log('Product is undefined:', product === undefined);
    console.log('Product has id:', product?.id);

    // Additional validation
    if (!product || !product.id) {
      console.error('Product validation failed in getProduct');
      console.error('Product:', product);
      console.error('Response data:', responseData);
      return null;
    }

    console.log('Product validation passed in getProduct');
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    console.error(
      'Error details:',
      error instanceof Error ? error.message : String(error),
    );
    console.error(
      'Error stack:',
      error instanceof Error ? error.stack : 'No stack',
    );
    return null;
  }
};

export default function ProductDetailsWrapper({
  productId,
}: ProductDetailsWrapperProps) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Loading product details for ID:', productId);

        const productData = await getProduct(productId);

        console.log('Product result:', productData);
        console.log('Product type:', typeof productData);
        console.log('Product is null:', productData === null);
        console.log('Product is undefined:', productData === undefined);
        console.log('Product has id:', productData?.id);

        if (!productData) {
          console.log('Product validation failed - showing not found page');
          setError('Product not found');
        } else {
          console.log(
            'Product validation passed - rendering ProductDetailsClient',
          );
          setProduct(productData);
        }
      } catch (err) {
        console.error('Error in fetchData:', err);
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The product you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <a
            href="/all-products"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Browse All Products
          </a>
        </div>
      </div>
    );
  }

  return <ProductDetailsClient product={product} />;
}
