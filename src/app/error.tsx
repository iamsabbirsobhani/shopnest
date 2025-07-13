'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  AlertTriangle,
  Home,
  RefreshCw,
  ArrowLeft,
  Mail,
  Phone,
  Wifi,
  WifiOff,
} from 'lucide-react';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log the error to an error reporting service in production
    console.error('Global error caught:', error);

    // You can add error reporting service here like:
    // Sentry.captureException(error);
    // LogRocket.captureException(error);
  }, [error]);

  const isNetworkError =
    error.message.includes('fetch') ||
    error.message.includes('network') ||
    error.message.includes('Failed to fetch');

  const is404Error =
    error.message.includes('404') || error.message.includes('not found');

  const getErrorIcon = () => {
    if (isNetworkError) return <WifiOff className="w-16 h-16 text-red-500" />;
    if (is404Error)
      return <AlertTriangle className="w-16 h-16 text-yellow-500" />;
    return <AlertTriangle className="w-16 h-16 text-red-500" />;
  };

  const getErrorTitle = () => {
    if (isNetworkError) return 'Connection Error';
    if (is404Error) return 'Page Not Found';
    return 'Something Went Wrong';
  };

  const getErrorDescription = () => {
    if (isNetworkError) {
      return "We're having trouble connecting to our servers. Please check your internet connection and try again.";
    }
    if (is404Error) {
      return "The page you're looking for doesn't exist or has been moved.";
    }
    return 'We encountered an unexpected error. Our team has been notified and is working to fix this issue.';
  };

  const getSuggestedActions = () => {
    if (isNetworkError) {
      return [
        'Check your internet connection',
        'Try refreshing the page',
        'Wait a few minutes and try again',
      ];
    }
    if (is404Error) {
      return [
        'Check the URL for typos',
        'Go back to the previous page',
        'Visit our homepage',
      ];
    }
    return [
      'Try refreshing the page',
      'Go back to the previous page',
      'Contact our support team',
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Error Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {/* Logo */}
          <div className="mb-8">
            <Link href="/" className="inline-block">
              <Image
                src="/images/buy-more-logo-2px.png"
                alt="Buy More Logo"
                width={120}
                height={60}
                className="h-8 sm:h-10 w-auto mx-auto"
                priority
              />
            </Link>
          </div>

          {/* Error Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center">
              {getErrorIcon()}
            </div>
          </div>

          {/* Error Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            {getErrorTitle()}
          </h1>

          {/* Error Description */}
          <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
            {getErrorDescription()}
          </p>

          {/* Error Code (in development) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg text-left">
              <p className="text-sm font-mono text-gray-700 break-all">
                <strong>Error:</strong> {error.message}
              </p>
              {error.digest && (
                <p className="text-sm font-mono text-gray-500 mt-2">
                  <strong>Digest:</strong> {error.digest}
                </p>
              )}
            </div>
          )}

          {/* Suggested Actions */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Suggested Actions:
            </h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {getSuggestedActions().map((action, index) => (
                <li
                  key={index}
                  className="flex items-center justify-center gap-2"
                >
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                  {action}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>

            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>

          {/* Contact Support */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500 mb-4">
              Still having trouble? Contact our support team:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
              <a
                href="mailto:support@buymore.com"
                className="flex items-center justify-center gap-2 text-green-600 hover:text-green-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
                support@buymore.com
              </a>
              <a
                href="tel:+1-800-BUYMORE"
                className="flex items-center justify-center gap-2 text-green-600 hover:text-green-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                1-800-BUYMORE
              </a>
            </div>
          </div>
        </div>

        {/* Additional Help */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Need Immediate Help?
            </h3>
            <p className="text-gray-600 mb-4">
              Our customer support team is available 24/7 to help you resolve
              any issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center justify-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Help Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
