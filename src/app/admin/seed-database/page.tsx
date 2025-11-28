'use client';

import { useState } from 'react';

export default function SeedDatabasePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const seedDatabase = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/seed-database', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to seed database');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Database Seeding
          </h1>

          <p className="text-gray-600 mb-6">
            This will populate your database with sample brands, categories, and
            products. This is safe to run multiple times - it will add new data
            each time.
          </p>

          <button
            onClick={seedDatabase}
            disabled={loading}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              loading
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {loading ? 'Seeding Database...' : 'Seed Database'}
          </button>

          {loading && (
            <div className="mt-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <p className="text-gray-600 mt-2">
                Please wait, this may take a moment...
              </p>
            </div>
          )}

          {error && (
            <div className="mt-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && (
            <div className="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <strong>Success!</strong> {result.message}
              <div className="mt-2 text-sm">
                <p>• Brands: {result.data.brands}</p>
                <p>• Categories: {result.data.categories}</p>
                <p>• Products: {result.data.products}</p>
                <p>• Images: {result.data.images}</p>
                <p>• Sizes: {result.data.sizes}</p>
              </div>
            </div>
          )}

          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Next Steps
            </h2>
            <div className="space-y-2 text-gray-600">
              <p>1. After seeding, test your APIs:</p>
              <ul className="ml-4 space-y-1">
                <li>
                  •{' '}
                  <a
                    href="/api/debug"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Debug API
                  </a>
                </li>
                <li>
                  •{' '}
                  <a
                    href="/api/categories"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Categories API
                  </a>
                </li>
                <li>
                  •{' '}
                  <a
                    href="/api/products"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Products API
                  </a>
                </li>
                <li>
                  •{' '}
                  <a
                    href="/api/products?gender=men"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Men's Products
                  </a>
                </li>
                <li>
                  •{' '}
                  <a
                    href="/api/products?gender=women"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Women's Products
                  </a>
                </li>
              </ul>
              <p>2. Test your product pages:</p>
              <ul className="ml-4 space-y-1">
                <li>
                  •{' '}
                  <a
                    href="/products/men"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Men's Products Page
                  </a>
                </li>
                <li>
                  •{' '}
                  <a
                    href="/products/women"
                    target="_blank"
                    className="text-blue-600 hover:underline"
                  >
                    Women's Products Page
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
