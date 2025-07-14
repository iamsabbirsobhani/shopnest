import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';
import Image from 'next/image';
import {
  User,
  Heart,
  ShoppingBag,
  Settings,
  ArrowRight,
  Trash2,
  ShoppingCart,
  Eye,
  Calendar,
  Tag,
  Users,
} from 'lucide-react';
import { WishlistItem } from '@/types';

interface ProductData {
  documentId: string;
  productName: string;
  productPrice: number;
  productImages?: Array<{ url: string }>;
  product_type?: { productTypeName: string };
  product_gender?: { GenderName: string };
}

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

// Function to fetch products from the database
async function getProducts() {
  try {
    const response = await fetch(
      `${baseUrl}/api/products?populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Showcase Notice Component
function ShowcaseNotice() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg
              className="w-5 h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            🚀 Demo Showcase - Full-Featured E-commerce Solution
          </h3>
          <p className="text-blue-800 mb-3">
            This is a <strong>demonstration</strong> with sample data. When you
            purchase the complete web application, all functionalities will be
            fully operational with real data, user authentication, payment
            processing, and complete e-commerce features.
          </p>
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-sm text-blue-700 mb-2">
              <strong>Ready to launch your own e-commerce platform?</strong>
            </p>
            <div className="flex items-center gap-2 text-blue-600">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="font-medium">
                Contact: sabbirsobhani@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function WishLists() {
  const supabase = await createClient();
  await supabase.auth.getUser();

  // Fetch real products from database
  const products = await getProducts();

  // Create wishlist items from real products (randomly selecting some)
  const wishlistItems: WishlistItem[] = products
    .slice(0, 6)
    .map((product: ProductData, index: number) => ({
      id: `wish-${index + 1}`,
      productId: product.documentId,
      productName: product.productName,
      productPrice: product.productPrice,
      productImage: product.productImages?.[0]?.url || '/hero/1.png',
      productType: product.product_type?.productTypeName || 'Product',
      productGender: product.product_gender?.GenderName || 'Unisex',
      addedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0], // Random date within last 30 days
      isInStock: Math.random() > 0.2, // 80% chance of being in stock
      availableSizes: ['S', 'M', 'L', 'XL'].slice(
        0,
        Math.floor(Math.random() * 4) + 1,
      ), // Random number of sizes
    }));

  const navigationItems = [
    {
      icon: <User className="w-5 h-5" />,
      label: 'Profile',
      href: '/user/profile/details',
      active: false,
      description: 'Account information and settings',
    },
    {
      icon: <Heart className="w-5 h-5" />,
      label: 'Wishlists',
      href: '/user/profile/wishlists',
      active: true,
      description: 'Your saved items and favorites',
    },
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      label: 'Orders',
      href: '/user/profile/orders',
      active: false,
      description: 'Order history and tracking',
    },
  ];

  const totalValue = wishlistItems.reduce(
    (sum, item) => sum + item.productPrice,
    0,
  );
  const inStockCount = wishlistItems.filter((item) => item.isInStock).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Showcase Notice */}
        <ShowcaseNotice />

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            My Wishlist
          </h1>
          <p className="text-gray-600">Your saved items and favorites</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:sticky lg:top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Account Menu
              </h2>
              <nav className="space-y-2">
                {navigationItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
                      item.active
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        item.active
                          ? 'bg-blue-100'
                          : 'bg-gray-100 group-hover:bg-gray-200'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{item.label}</div>
                      <div className="text-sm text-gray-500 truncate">
                        {item.description}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 flex-shrink-0 transition-transform ${
                        item.active
                          ? 'text-blue-600'
                          : 'text-gray-400 group-hover:text-gray-600'
                      }`}
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Wishlist Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 sm:mb-8">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                    {wishlistItems.length}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Total Items
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-green-600 mb-1">
                    {inStockCount}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    In Stock
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1">
                    ${totalValue.toFixed(2)}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Total Value
                  </div>
                </div>
              </div>
            </div>

            {/* Wishlist Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Saved Items
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">Last updated:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              {wishlistItems.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Your wishlist is empty
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start adding items to your wishlist to see them here
                  </p>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {wishlistItems.map((item) => (
                    <div
                      key={item.id}
                      className="border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-all duration-200 group"
                    >
                      {/* Product Image */}
                      <div className="relative mb-4">
                        <div className="relative w-full h-48 sm:h-56 rounded-lg overflow-hidden bg-gray-100">
                          <Image
                            src={item.productImage}
                            alt={item.productName}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <button className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                        {!item.isInStock && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            Out of Stock
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                            {item.productName}
                          </h4>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Tag className="w-3 h-3" />
                            <span>{item.productType}</span>
                            <span>•</span>
                            <Users className="w-3 h-3" />
                            <span>{item.productGender}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-gray-900">
                            ${item.productPrice.toFixed(2)}
                          </span>
                          <div className="flex items-center gap-1">
                            {item.isInStock ? (
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            ) : (
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            )}
                            <span className="text-xs text-gray-600">
                              {item.isInStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>
                        </div>

                        {/* Available Sizes */}
                        {item.availableSizes.length > 0 && (
                          <div>
                            <p className="text-xs text-gray-600 mb-2">
                              Available Sizes:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {item.availableSizes.map((size) => (
                                <span
                                  key={size}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                                >
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2 pt-3 border-t border-gray-100">
                          <Link
                            href={`/product/details/${item.productId}`}
                            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                          >
                            <Eye className="w-4 h-4" />
                            View
                          </Link>
                          {item.isInStock && (
                            <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors text-sm">
                              <ShoppingCart className="w-4 h-4" />
                              Add to Cart
                            </button>
                          )}
                        </div>

                        {/* Added Date */}
                        <p className="text-xs text-gray-500 text-center">
                          Added on {new Date(item.addedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
