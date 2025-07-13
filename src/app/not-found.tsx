'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Home,
  ArrowLeft,
  ShoppingBag,
  MapPin,
  Clock,
} from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* 404 Container */}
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

          {/* 404 Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-yellow-50 rounded-full flex items-center justify-center">
              <Search className="w-16 h-16 text-yellow-500" />
            </div>
          </div>

          {/* 404 Number */}
          <div className="text-8xl md:text-9xl font-bold text-gray-200 mb-4">
            404
          </div>

          {/* Error Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Page Not Found
          </h1>

          {/* Error Description */}
          <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
            Oops! The page you&apos;re looking for doesn&apos;t exist. It might
            have been moved, deleted, or you entered the wrong URL.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Link
              href="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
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

          {/* Popular Pages */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">
              Popular Pages:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/products/women"
                className="flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-green-600" />
                Women&apos;s Collection
              </Link>
              <Link
                href="/products/men"
                className="flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm"
              >
                <ShoppingBag className="w-4 h-4 text-green-600" />
                Men&apos;s Collection
              </Link>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Can&apos;t Find What You&apos;re Looking For?
            </h3>
            <p className="text-gray-600 mb-4">
              Try searching our site or browse our categories to find what you
              need.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/search"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
                Search Products
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>

        {/* Store Info */}
        <div className="mt-6 text-center">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-green-600" />
                <span>Visit our stores</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-green-600" />
                <span>24/7 Online Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
