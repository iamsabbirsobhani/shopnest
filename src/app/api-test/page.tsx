'use client';

import { useState } from 'react';

export default function ApiTest() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testApi = async () => {
    setLoading(true);
    setResult('Testing API...');

    try {
      const response = await fetch('http://localhost:8000/api/products/1625/', {
        cache: 'no-store',
      });

      console.log('Response status:', response.status);
      console.log(
        'Response headers:',
        Object.fromEntries(response.headers.entries()),
      );

      if (!response.ok) {
        setResult(`API Error: ${response.status} ${response.statusText}`);
        return;
      }

      const data = await response.json();
      setResult(`Success! Product: ${data.name || 'Unknown'}`);
      console.log('API Response:', data);
    } catch (error) {
      setResult(
        `Network Error: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      console.error('API Test Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">API Test Page</h1>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">
            Test Django API Connection
          </h2>

          <button
            onClick={testApi}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 mb-4"
          >
            {loading ? 'Testing...' : 'Test API Connection'}
          </button>

          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Result:</h3>
            <pre className="whitespace-pre-wrap text-sm">
              {result || 'Click the button to test the API'}
            </pre>
          </div>

          <div className="mt-6 text-sm text-gray-600">
            <h3 className="font-semibold mb-2">What this tests:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Network connectivity to Django API</li>
              <li>API endpoint accessibility</li>
              <li>JSON response parsing</li>
              <li>Product data structure</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
