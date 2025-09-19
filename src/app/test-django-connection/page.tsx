'use client';

import { useState } from 'react';

export default function TestDjangoConnection() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testDjangoServer = async () => {
    setLoading(true);
    setResult('Testing Django server connection...');

    try {
      // Test basic Django server
      const response = await fetch('http://localhost:8000/', {
        cache: 'no-store',
      });

      console.log('Django server response status:', response.status);
      console.log(
        'Django server response headers:',
        Object.fromEntries(response.headers.entries()),
      );

      if (response.ok) {
        setResult(
          `✅ Django server is running!\n\nStatus: ${response.status}\nURL: http://localhost:8000/`,
        );
      } else {
        setResult(`⚠️ Django server responded with status: ${response.status}`);
      }
    } catch (error) {
      setResult(
        `❌ Django server connection failed!\n\nError: ${
          error instanceof Error ? error.message : String(error)
        }\n\nThis means:\n- Django server is not running\n- Wrong port (should be 8000)\n- Network connectivity issue`,
      );
      console.error('Django server test error:', error);
    } finally {
      setLoading(false);
    }
  };

  const testProductsAPI = async () => {
    setLoading(true);
    setResult('Testing products API...');

    try {
      const response = await fetch(
        'http://localhost:8000/api/products/?page_size=1',
        {
          cache: 'no-store',
        },
      );

      console.log('Products API response status:', response.status);
      console.log(
        'Products API response headers:',
        Object.fromEntries(response.headers.entries()),
      );

      if (response.ok) {
        const data = await response.json();
        setResult(
          `✅ Products API is working!\n\nStatus: ${
            response.status
          }\nTotal products: ${data.count || 'Unknown'}\nFirst product: ${
            data.results?.[0]?.name || 'None'
          }`,
        );
      } else {
        setResult(`⚠️ Products API responded with status: ${response.status}`);
      }
    } catch (error) {
      setResult(
        `❌ Products API failed!\n\nError: ${
          error instanceof Error ? error.message : String(error)
        }\n\nThis means:\n- Django server is not running\n- API endpoint is wrong\n- CORS issue`,
      );
      console.error('Products API test error:', error);
    } finally {
      setLoading(false);
    }
  };

  const testSpecificProduct = async () => {
    setLoading(true);
    setResult('Testing specific product API...');

    try {
      const response = await fetch('http://localhost:8000/api/products/1180/', {
        cache: 'no-store',
      });

      console.log('Specific product API response status:', response.status);
      console.log(
        'Specific product API response headers:',
        Object.fromEntries(response.headers.entries()),
      );

      if (response.ok) {
        const data = await response.json();
        setResult(
          `✅ Specific product API is working!\n\nStatus: ${response.status}\nProduct ID: ${data.id}\nProduct Name: ${data.name}\nPrice: $${data.price}`,
        );
      } else {
        setResult(
          `⚠️ Specific product API responded with status: ${response.status}`,
        );
      }
    } catch (error) {
      setResult(
        `❌ Specific product API failed!\n\nError: ${
          error instanceof Error ? error.message : String(error)
        }\n\nThis means:\n- Django server is not running\n- Product ID 1180 doesn't exist\n- API endpoint is wrong`,
      );
      console.error('Specific product API test error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Django Server Connection Test
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-lg space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            <p>
              This page tests the connection to your Django server step by step.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={testDjangoServer}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Django Server (Basic)'}
            </button>

            <button
              onClick={testProductsAPI}
              disabled={loading}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Products API'}
            </button>

            <button
              onClick={testSpecificProduct}
              disabled={loading}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50"
            >
              {loading ? 'Testing...' : 'Test Specific Product (ID: 1180)'}
            </button>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Result:</h3>
            <pre className="whitespace-pre-wrap text-sm">
              {result || 'Click a button to test'}
            </pre>
          </div>

          <div className="text-sm text-gray-600">
            <h3 className="font-semibold mb-2">What to do if tests fail:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>
                Make sure Django server is running:{' '}
                <code>python manage.py runserver</code>
              </li>
              <li>Check if Django is running on port 8000</li>
              <li>Verify the API endpoints in your Django project</li>
              <li>Check for CORS issues in Django settings</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
