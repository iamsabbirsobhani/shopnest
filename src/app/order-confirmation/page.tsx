'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart, useCartActions } from '@/store/hooks';
import {
  CheckCircle,
  Truck,
  ShoppingBag,
  Download,
  Share2,
  ArrowRight,
  Info,
  Sparkles,
  Gift,
  Heart,
  Star,
  Package,
  Clock,
  MapPin,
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
  const [showConfetti, setShowConfetti] = useState(false);

  // Clear cart on component mount (only once)
  useEffect(() => {
    if (!hasClearedCart && cartItems.length > 0) {
      clearCart();
      setHasClearedCart(true);
    }
  }, [clearCart, cartItems.length, hasClearedCart]);

  // Show confetti animation
  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
              }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
          ))}
        </div>
      )}

      {/* Demo Notice */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 relative z-10">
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2 animate-fade-in">
            🎉 Order Confirmed!
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Thank you for your purchase! We&apos;re excited to get your order
            ready.
          </p>
          <div className="bg-white rounded-2xl p-4 inline-block shadow-lg border border-green-200">
            <p className="text-sm text-gray-600">Order Number</p>
            <p className="text-lg font-bold text-green-600">{orderNumber}</p>
          </div>
        </div>

        {/* Order Summary Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Order Summary</h2>
          </div>

          {/* Items */}
          <div className="space-y-4 mb-6">
            {cartItems.map((item, index) => (
              <div
                key={`${item.documentId}-${item.size}-${index}`}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="relative w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src={item.productImage || '/hero/1.png'}
                    alt={item.productName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {item.productName}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Size: {item.size} • Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    ${(item.productPrice * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Price Breakdown */}
          <div className="border-t border-gray-200 pt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-900">
                ${calculateTotal().toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax</span>
              <span className="text-gray-900">
                ${(calculateTotal() * 0.08).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
              <span className="text-gray-900">Total</span>
              <span className="text-green-600">
                ${(calculateTotal() * 1.08).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Delivery & Next Steps */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Delivery Information */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <Truck className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                Delivery Details
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                <Clock className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Estimated Delivery
                  </p>
                  <p className="text-sm text-gray-600">{estimatedDelivery}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <MapPin className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Shipping Address
                  </p>
                  <p className="text-sm text-gray-600">
                    Demo Address • New York, NY
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">
                What&apos;s Next?
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    Order Processing
                  </p>
                  <p className="text-sm text-gray-600">
                    We&apos;ll start preparing your order
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    Shipping Confirmation
                  </p>
                  <p className="text-sm text-gray-600">
                    You&apos;ll receive tracking details
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    Enjoy Your Purchase!
                  </p>
                  <p className="text-sm text-gray-600">
                    Your items will arrive soon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link
            href="/"
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-2xl text-center font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>Continue Shopping</span>
            </div>
          </Link>

          <button
            onClick={handleDownloadReceipt}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-2xl text-center font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              <span>Download Receipt</span>
            </div>
          </button>

          <button
            onClick={handleShareOrder}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-2xl text-center font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center gap-2">
              <Share2 className="w-5 h-5" />
              <span>Share Order</span>
            </div>
          </button>

          <Link
            href="/user/profile/orders"
            className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-4 rounded-2xl text-center font-semibold hover:from-orange-700 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              <span>View Orders</span>
            </div>
          </Link>
        </div>

        {/* Special Offers */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 text-white text-center shadow-xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold">Special Offer!</h3>
          </div>
          <p className="text-lg mb-4">
            Get 20% off your next purchase with code:{' '}
            <span className="font-bold bg-white/20 px-3 py-1 rounded-full">
              WELCOME20
            </span>
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
          >
            <Star className="w-5 h-5" />
            Shop Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">
            Need help? Contact us at{' '}
            <a
              href="mailto:support@buymore.com"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              support@buymore.com
            </a>
          </p>
        </div>
      </div>

      {/* CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
