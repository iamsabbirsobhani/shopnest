'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart, useCartActions } from '@/store/hooks';
import {
  CheckCircle,
  Truck,
  Mail,
  Home,
  ShoppingBag,
  Download,
  Share2,
  ArrowRight,
  Info,
} from 'lucide-react';

export default function OrderConfirmationPage() {
  const { cartItems } = useCart();
  const { clearCart } = useCartActions();
  const router = useRouter();
  const [orderNumber] = useState(`ORD-${Date.now().toString().slice(-8)}`);
  const [estimatedDelivery] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 5); // 5 days from now
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  });
  const [hasClearedCart, setHasClearedCart] = useState(false);

  // Clear cart on component mount (only once)
  useEffect(() => {
    if (!hasClearedCart && cartItems.length > 0) {
      clearCart();
      setHasClearedCart(true);
    }
  }, [clearCart, cartItems.length, hasClearedCart]);

  // Redirect if no items (shouldn't happen but safety check)
  useEffect(() => {
    if (hasClearedCart && cartItems.length === 0) {
      // Don't redirect immediately, let user see the confirmation
      const timeoutId = setTimeout(() => {
        router.push('/');
      }, 10000); // Redirect after 10 seconds

      return () => clearTimeout(timeoutId);
    }
  }, [cartItems.length, router, hasClearedCart]);

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.productPrice * item.quantity,
      0,
    );
  };

  const handleDownloadReceipt = () => {
    // In a real app, this would generate and download a PDF receipt
    const receiptData = {
      orderNumber,
      items: cartItems,
      total: calculateTotal(),
      date: new Date().toLocaleDateString(),
    };

    const blob = new Blob([JSON.stringify(receiptData, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${orderNumber}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleShareOrder = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Order from Buy More',
        text: `I just placed an order (${orderNumber}) on Buy More!`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `I just placed an order (${orderNumber}) on Buy More! Check it out: ${window.location.href}`,
      );
    }
  };

  if (cartItems.length === 0) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Demo Notice */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm">
          <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">
            <Info className="w-3 h-3" />
          </div>
          <span>
            🎉 Demo Order Confirmation - This is a demonstration of the order
            completion flow
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Thank you for your order!
          </h1>
          <p className="text-gray-600 mb-4">
            We&apos;ve received your order and will begin processing it right
            away.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 inline-block">
            <p className="text-sm text-green-800">
              <strong>Order Number:</strong> {orderNumber}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={`${item.documentId}-${item.size}`}
                    className="flex items-center space-x-4"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={item.productImage}
                        alt={item.productName}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {item.productName}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Size: {item.size} • Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      ${(item.productPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-4 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">Free</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">
                    ${(calculateTotal() * 0.08).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold mt-2 pt-2 border-t border-gray-200">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">
                    ${(calculateTotal() * 1.08).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">
                    Shipping Address
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p>John Doe</p>
                    <p>123 Main Street</p>
                    <p>Apt 4B</p>
                    <p>New York, NY 10001</p>
                    <p>United States</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">
                    Shipping Method
                  </h3>
                  <div className="text-sm text-gray-600">
                    <p>Standard Shipping</p>
                    <p>3-5 business days</p>
                    <p className="text-green-600 font-medium">Free</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                What&apos;s Next?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Order Confirmation Email
                    </h3>
                    <p className="text-sm text-gray-600">
                      We&apos;ve sent a confirmation email with your order
                      details and tracking information.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Shipping Updates
                    </h3>
                    <p className="text-sm text-gray-600">
                      You&apos;ll receive email updates as your order ships.
                      Estimated delivery: {estimatedDelivery}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      Order Processing
                    </h3>
                    <p className="text-sm text-gray-600">
                      Your order is being processed and will ship within 1-2
                      business days.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Actions
              </h2>

              <div className="space-y-3">
                <button
                  onClick={handleDownloadReceipt}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Receipt</span>
                </button>

                <button
                  onClick={handleShareOrder}
                  className="w-full flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Order</span>
                </button>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  Need Help?
                </h3>
                <div className="space-y-2">
                  <Link
                    href="/contact"
                    className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Contact Customer Support
                  </Link>
                  <Link
                    href="/faq"
                    className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    View FAQ
                  </Link>
                  <Link
                    href="/returns"
                    className="block text-sm text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    Return Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
