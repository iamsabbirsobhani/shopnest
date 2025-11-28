'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowLeft,
  Sparkles,
  Star,
  Eye,
  Gift,
} from 'lucide-react';
import { useCartActions } from '@/store/hooks';
import { useToast } from '@/components/Toast/ToastContext';

interface FavoriteItem {
  documentId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  addedAt: string;
}

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingItem, setRemovingItem] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState<string | null>(null);
  const [backUrl, setBackUrl] = useState<string | null>(null);
  const { addToCart } = useCartActions();
  const { showToast } = useToast();

  useEffect(() => {
    loadFavorites();

    // Get the stored return URL from sessionStorage
    const storedUrl = sessionStorage.getItem('favoritesReturnUrl');

    if (storedUrl) {
      setBackUrl(storedUrl);
    } else {
      // Fallback: try to determine from referrer
      try {
        if (document.referrer) {
          const referrerUrl = new URL(document.referrer);
          const currentOrigin = window.location.origin;

          // Only use referrer if it's from the same origin
          if (referrerUrl.origin === currentOrigin) {
            const referrerPath = referrerUrl.pathname;

            // Check if coming from profile
            if (referrerPath.includes('/user/profile')) {
              setBackUrl('/user/profile/details');
            }
            // Check if coming from product details
            else if (referrerPath.includes('/product/details/')) {
              setBackUrl(referrerPath);
            }
            // Check if coming from products page
            else if (referrerPath.includes('/products/')) {
              setBackUrl(referrerPath);
            }
            // Default to home
            else {
              setBackUrl('/');
            }
          } else {
            setBackUrl('/');
          }
        } else {
          setBackUrl('/');
        }
      } catch {
        setBackUrl('/');
      }
    }

    // Listen for favorites changes
    const handleFavoritesChange = () => {
      loadFavorites();
    };

    window.addEventListener('favoritesChanged', handleFavoritesChange);

    return () => {
      window.removeEventListener('favoritesChanged', handleFavoritesChange);
    };
  }, []);

  const loadFavorites = () => {
    try {
      const storedFavorites = JSON.parse(
        localStorage.getItem('favorites') || '[]',
      );
      setFavorites(storedFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  };

  const removeFromFavorites = async (documentId: string) => {
    setRemovingItem(documentId);

    try {
      const updatedFavorites = favorites.filter(
        (item) => item.documentId !== documentId,
      );
      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
      setFavorites(updatedFavorites);

      // Show success message
      showToast('Removed from favorites', 'success');

      // Dispatch event to notify other components
      window.dispatchEvent(new Event('favoritesChanged'));
    } catch (error) {
      console.error('Error removing from favorites:', error);
      showToast('Failed to remove from favorites', 'error');
    } finally {
      setRemovingItem(null);
    }
  };

  const calculateTotal = () => {
    return favorites.reduce((total, item) => total + item.productPrice, 0);
  };

  const handleAddToCart = async (item: FavoriteItem) => {
    if (addingToCart === item.documentId) return;

    setAddingToCart(item.documentId);

    try {
      const cartItem = {
        id: item.documentId,
        documentId: item.documentId,
        productName: item.productName,
        productPrice: item.productPrice,
        productImage: item.productImage,
        size: 'M', // Default size for favorites
        quantity: 1,
        maxQuantity: 10,
      };

      addToCart(cartItem);
      showToast(`${item.productName} added to cart!`, 'success');
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('Failed to add item to cart', 'error');
    } finally {
      setAddingToCart(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-red-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  // Get the stored URL (in case state hasn't updated)
                  const storedUrl =
                    sessionStorage.getItem('favoritesReturnUrl');
                  const urlToUse = backUrl || storedUrl;

                  // Clear the stored URL before navigating
                  sessionStorage.removeItem('favoritesReturnUrl');

                  if (
                    urlToUse &&
                    urlToUse !== '/favorites' &&
                    urlToUse !== window.location.pathname
                  ) {
                    router.push(urlToUse);
                  } else {
                    // Fallback to browser back
                    if (window.history.length > 1) {
                      router.back();
                    } else {
                      router.push('/');
                    }
                  }
                }}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>
                  {(
                    backUrl || sessionStorage.getItem('favoritesReturnUrl')
                  )?.includes('/user/profile')
                    ? 'Back to Profile'
                    : (
                        backUrl || sessionStorage.getItem('favoritesReturnUrl')
                      )?.includes('/product/details')
                    ? 'Back to Product'
                    : (
                        backUrl || sessionStorage.getItem('favoritesReturnUrl')
                      )?.includes('/products')
                    ? 'Back to Products'
                    : 'Back to Shop'}
                </span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  My Favorites
                </h1>
                <p className="text-sm text-gray-600">
                  {favorites.length} items
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Showcase Notice */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 mb-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold">💝 Favorites Demo</h2>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            This is a <strong>demo favorites system</strong> using local
            storage. Your favorites are stored in your browser and will persist
            during your session. In a real application, this would be connected
            to a database with user authentication.
          </p>
        </div>

        {favorites.length === 0 ? (
          /* Empty State */
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your favorites are empty
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              Start exploring our collection and add items you love to your
              favorites!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products/women"
                className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Shop Women
              </Link>
              <Link
                href="/products/men"
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-5 h-5" />
                Shop Men
              </Link>
            </div>
          </div>
        ) : (
          /* Favorites Content */
          <>
            {/* Stats Card */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {favorites.length}
                  </h3>
                  <p className="text-gray-600">Favorite Items</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ShoppingBag className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    ${calculateTotal().toFixed(2)}
                  </h3>
                  <p className="text-gray-600">Total Value</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gift className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Free</h3>
                  <p className="text-gray-600">Shipping</p>
                </div>
              </div>
            </div>

            {/* Favorites Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((item) => (
                <div
                  key={item.documentId}
                  className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                    <Image
                      src={item.productImage}
                      alt={item.productName}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromFavorites(item.documentId)}
                      disabled={removingItem === item.documentId}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-red-500 hover:text-white transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                      {removingItem === item.documentId ? (
                        <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </button>

                    {/* Added Date Badge */}
                    <div className="absolute bottom-3 left-3">
                      <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                        Added {new Date(item.addedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {item.productName}
                    </h3>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-bold text-gray-900">
                        ${item.productPrice}
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className="w-3 h-3 text-yellow-400 fill-current"
                          />
                        ))}
                        <span className="text-xs text-gray-500 ml-1">(24)</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Link
                        href={`/product/details/${item.documentId}`}
                        className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Link>
                      <button
                        onClick={() => handleAddToCart(item)}
                        disabled={addingToCart === item.documentId}
                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1 ${
                          addingToCart === item.documentId
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-red-500 text-white hover:bg-red-600'
                        }`}
                      >
                        {addingToCart === item.documentId ? (
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <ShoppingBag className="w-4 h-4" />
                        )}
                        {addingToCart === item.documentId
                          ? 'Adding...'
                          : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 text-center">
              <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-8 text-white">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Ready to Shop More?</h3>
                </div>
                <p className="text-lg mb-6 opacity-90">
                  Discover more amazing products and add them to your favorites!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/products/women"
                    className="bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Heart className="w-5 h-5" />
                    Shop Women
                  </Link>
                  <Link
                    href="/products/men"
                    className="bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Shop Men
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
