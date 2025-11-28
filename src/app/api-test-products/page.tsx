'use client';

import { useState, useEffect } from 'react';

interface Product {
  id: number;
  unique_id: string;
  name: string;
  price: number;
  discount: number;
  description: string;
  gender: string;
  size_and_fit: string;
  look_after_me: string;
  origin_url: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  brand_id: number;
  category_id: number;
  brand?: { id: number; name: string };
  category?: { id: number; name: string };
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}

export default function ApiTestPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const testApis = async () => {
      try {
        setLoading(true);
        setError(null);

        // Test categories API
        console.log('Testing categories API...');
        const categoriesResponse = await fetch('/api/categories');
        if (!categoriesResponse.ok) {
          throw new Error(
            `Categories API failed: ${categoriesResponse.status}`,
          );
        }
        const categoriesData = await categoriesResponse.json();
        console.log('Categories response:', categoriesData);
        setCategories(categoriesData);

        // Test products API
        console.log('Testing products API...');
        const productsResponse = await fetch(
          '/api/products?gender=men&page=1&page_size=5',
        );
        if (!productsResponse.ok) {
          throw new Error(`Products API failed: ${productsResponse.status}`);
        }
        const productsData: ApiResponse = await productsResponse.json();
        console.log('Products response:', productsData);
        setProducts(productsData.results);
      } catch (err) {
        console.error('API test error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    testApis();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Testing APIs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          API Test Results
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Categories Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Categories API (/api/categories)
            </h2>
            {categories.length > 0 ? (
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.id} className="p-3 bg-gray-50 rounded">
                    <div className="font-medium">{category.name}</div>
                    <div className="text-sm text-gray-600">
                      ID: {category.id}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No categories found</p>
            )}
          </div>

          {/* Products Section */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Products API (/api/products?gender=men)
            </h2>
            {products.length > 0 ? (
              <div className="space-y-3">
                {products.map((product) => (
                  <div key={product.id} className="p-3 bg-gray-50 rounded">
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-gray-600">
                      Price: ${product.price} | Gender: {product.gender}
                    </div>
                    <div className="text-sm text-gray-500">
                      Brand: {product.brand?.name || 'N/A'} | Category:{' '}
                      {product.category?.name || 'N/A'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No products found</p>
            )}
          </div>
        </div>

        {/* Test Links */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Test Links
          </h2>
          <div className="space-y-2">
            <div>
              <strong>Categories:</strong>{' '}
              <a
                href="/api/categories"
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                /api/categories
              </a>
            </div>
            <div>
              <strong>Products (Men):</strong>{' '}
              <a
                href="/api/products?gender=men"
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                /api/products?gender=men
              </a>
            </div>
            <div>
              <strong>Products (Women):</strong>{' '}
              <a
                href="/api/products?gender=women"
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                /api/products?gender=women
              </a>
            </div>
            <div>
              <strong>All Products:</strong>{' '}
              <a
                href="/api/products"
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                /api/products
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
