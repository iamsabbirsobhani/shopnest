'use client';

import { useState } from 'react';

export default function TestProductDetails() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [productId, setProductId] = useState('1180');

  const testProductDetails = async () => {
    setLoading(true);
    setResult('Testing product details...');

    try {
      // Test the same endpoint that the product details page uses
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

      // Test the same validation logic as the product details page
      if (!data || !data.id) {
        setResult(
          `Product validation failed:\n- data: ${!!data}\n- data.id: ${
            data?.id
          }\n- data.name: ${data?.name}`,
        );
        return;
      }

      setResult(
        `✅ Product Details Test PASSED!\n\nProduct ID: ${data.id}\nName: ${
          data.name
        }\nPrice: $${data.price}\nGender: ${data.gender}\nCategory: ${
          data.category_name
        }\nBrand: ${data.brand_name}\nImages: ${
          data.images?.length || 0
        }\nSizes: ${
          data.sizes?.length || 0
        }\n\nThis product should work in the product details page!`,
      );
      console.log('Product Details Test Success:', data);
    } catch (error) {
      setResult(
        `❌ Network Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      console.error('Product Details Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const testProductDetailsPage = async () => {
    setLoading(true);
    setResult('Testing product details page...');

    try {
      // Test the actual product details page
      const response = await fetch(`/product/details/${productId}`, {
        cache: 'no-store',
      });

      console.log('Page response status:', response.status);

      if (!response.ok) {
        setResult(`Page Error: ${response.status} ${response.statusText}`);
        return;
      }

      const html = await response.text();

      if (html.includes('Product Not Found')) {
        setResult(
          `❌ Product Details Page shows "Product Not Found"\n\nThis means there's an issue with the page logic, not the API.\n\nCheck the console for more details.`,
        );
      } else if (html.includes(productId)) {
        setResult(
          `✅ Product Details Page loaded successfully!\n\nProduct ID ${productId} is working in the page.`,
        );
      } else {
        setResult(
          `⚠️ Product Details Page loaded but content unclear.\n\nStatus: ${response.status}\nContent length: ${html.length} characters`,
        );
      }
    } catch (error) {
      setResult(
        `❌ Page Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      console.error('Product Details Page Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Product Details Debug Test</h1>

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
              onClick={testProductDetails}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test API Endpoint'}
            </button>

            <button
              onClick={testProductDetailsPage}
              disabled={loading}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Product Page'}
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
              <li>API endpoint for individual products</li>
              <li>Product validation logic</li>
              <li>Product details page rendering</li>
              <li>Comparison between API and page results</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
