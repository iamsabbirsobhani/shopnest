'use client';

import { useState } from 'react';

export default function TestProduct() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [productId, setProductId] = useState('1180');

  const testProduct = async () => {
    setLoading(true);
    setResult('Testing product...');

    try {
      const response = await fetch(
        `http://localhost:8000/api/products/${productId}/`,
        {
          cache: 'no-store',
        },
      );

      console.log('Response status:', response.status);
      console.log(
        'Response headers:',
        Object.fromEntries(response.headers.entries()),
      );

      if (!response.ok) {
        const errorText = await response.text();
        setResult(
          `API Error: ${response.status} ${response.statusText}\nResponse: ${errorText}`,
        );
        return;
      }

      const data = await response.json();
      setResult(
        `Success! Product: ${data.name || 'Unknown'}\nID: ${data.id}\nPrice: ${
          data.price
        }`,
      );
      console.log('Product Response:', data);
    } catch (error) {
      setResult(
        `Network Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      console.error('Product Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const testProductsList = async () => {
    setLoading(true);
    setResult('Testing products list...');

    try {
      const response = await fetch(
        'http://localhost:8000/api/products/?page_size=5',
        {
          cache: 'no-store',
        },
      );

      if (!response.ok) {
        setResult(`API Error: ${response.status} ${response.statusText}`);
        return;
      }

      const data = await response.json();
      const productIds =
        data.results?.map((p: any) => `${p.id}: ${p.name}`).join('\n') ||
        'No products';
      setResult(`Products List (first 5):\n${productIds}`);
      console.log('Products List Response:', data);
    } catch (error) {
      setResult(
        `Network Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      console.error('Products List Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Product Details Test</h1>

        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Product ID to test:
            </label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg"
              placeholder="Enter product ID"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={testProduct}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Product Details'}
            </button>

            <button
              onClick={testProductsList}
              disabled={loading}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Products List'}
            </button>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Result:</h3>
            <pre className="whitespace-pre-wrap text-sm">
              {result || 'Click a button to test'}
            </pre>
          </div>

          <div className="text-sm text-gray-600">
            <h3 className="font-semibold mb-2">What this tests:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Individual product details endpoint</li>
              <li>Products list endpoint</li>
              <li>Valid product IDs</li>
              <li>API response formats</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
