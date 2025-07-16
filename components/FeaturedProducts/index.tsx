'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star, TrendingUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartActions } from '@/store/hooks';
import { useToast } from '@/components/Toast/ToastContext';

interface FavoriteItem {
  documentId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  addedAt: string;
}

const featuredProducts = [
  {
    id: 1,
    documentId: 'g2625fsbgj9tx4hu11n1fbtv',
    name: 'Premium Cotton T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: '/featureProducts/tshirt.png',
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isHot: false,
    discount: 25,
  },
  {
    id: 2,
    documentId: 'ul6o2nrhcaun4j8xlvjdal7z',
    name: 'Slim Fit Jeans',
    price: 79.99,
    originalPrice: 99.99,
    image: '/featureProducts/jeans.png',
    rating: 4.9,
    reviews: 89,
    isNew: false,
    isHot: true,
    discount: 20,
  },
  {
    id: 3,
    documentId: 'hif6u5pefmxeuwg3s8y07cj9',
    name: 'Casual Blazer',
    price: 129.99,
    originalPrice: 159.99,
    image: '/featureProducts/blazer.png',
    rating: 4.7,
    reviews: 67,
    isNew: true,
    isHot: false,
    discount: 19,
  },
  {
    id: 4,
    documentId: 'v7n1tt3d4vc5sf5zo364gzff',
    name: 'Summer Dress',
    price: 59.99,
    originalPrice: 79.99,
    image: '/featureProducts/summer.png',
    rating: 4.6,
    reviews: 156,
    isNew: false,
    isHot: true,
    discount: 25,
  },
];

export default function FeaturedProducts() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isAddingToFavorites, setIsAddingToFavorites] = useState<string | null>(
    null,
  );
  const [isAddingToCart, setIsAddingToCart] = useState<string | null>(null);
  const { addToCart } = useCartActions();
  const { showToast } = useToast();

  // Check if items are in favorites on component mount
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const wishlistIds = favorites.map((item: FavoriteItem) => item.documentId);
    setWishlist(wishlistIds);
  }, []);

  const toggleWishlist = async (
    documentId: string,
    productName: string,
    productPrice: number,
    productImage: string,
  ) => {
    if (isAddingToFavorites === documentId) return;

    setIsAddingToFavorites(documentId);

    try {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

      if (wishlist.includes(documentId)) {
        // Remove from favorites
        const updatedFavorites = favorites.filter(
          (item: FavoriteItem) => item.documentId !== documentId,
        );
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setWishlist((prev) => prev.filter((id) => id !== documentId));

        // Show removal toast
        showToast('Removed from favorites', 'info');
      } else {
        // Add to favorites
        const newFavorite: FavoriteItem = {
          documentId,
          productName,
          productPrice,
          productImage,
          addedAt: new Date().toISOString(),
        };

        const updatedFavorites = [...favorites, newFavorite];
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setWishlist((prev) => [...prev, documentId]);

        // Show success toast
        showToast('Added to favorites! ❤️', 'success');
      }

      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event('favoritesChanged'));
    } catch (error) {
      console.error('Error updating favorites:', error);
      showToast('Failed to update favorites', 'error');
    } finally {
      setIsAddingToFavorites(null);
    }
  };

  const handleAddToCart = async (
    documentId: string,
    productName: string,
    productPrice: number,
    productImage: string,
  ) => {
    if (isAddingToCart === documentId) return;

    setIsAddingToCart(documentId);

    try {
      const cartItem = {
        id: documentId,
        documentId,
        productName,
        productPrice,
        productImage,
        size: 'M', // Default size for featured products
        quantity: 1,
        maxQuantity: 10,
      };

      addToCart(cartItem);
      showToast(`${productName} added to cart!`, 'success');
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('Failed to add item to cart', 'error');
    } finally {
      setIsAddingToCart(null);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Featured Products
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Trending Now
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular and trending products loved by customers
            worldwide
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <Link href={`/product/details/${product.documentId}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={400}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                  />
                </Link>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      NEW
                    </span>
                  )}
                  {product.isHot && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      HOT
                    </span>
                  )}
                </div>

                {/* Discount Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    -{product.discount}%
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() =>
                      toggleWishlist(
                        product.documentId,
                        product.name,
                        product.price,
                        product.image,
                      )
                    }
                    disabled={isAddingToFavorites === product.documentId}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      wishlist.includes(product.documentId)
                        ? 'bg-red-500 text-white'
                        : 'bg-white text-gray-600 hover:bg-red-500 hover:text-white'
                    } ${
                      isAddingToFavorites === product.documentId
                        ? 'cursor-not-allowed'
                        : ''
                    }`}
                  >
                    {isAddingToFavorites === product.documentId ? (
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <Heart
                        className={`w-5 h-5 ${
                          wishlist.includes(product.documentId)
                            ? 'fill-current'
                            : ''
                        }`}
                      />
                    )}
                  </button>
                  <button
                    onClick={() =>
                      handleAddToCart(
                        product.documentId,
                        product.name,
                        product.price,
                        product.image,
                      )
                    }
                    disabled={isAddingToCart === product.documentId}
                    className={`w-10 h-10 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-all duration-300 ${
                      isAddingToCart === product.documentId
                        ? 'cursor-not-allowed opacity-75'
                        : ''
                    }`}
                  >
                    {isAddingToCart === product.documentId ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <ShoppingCart className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                {/* Product Name */}
                <Link href={`/product/details/${product.documentId}`}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-green-600 transition-colors cursor-pointer">
                    {product.name}
                  </h3>
                </Link>

                {/* Price */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl font-bold text-gray-900">
                    ${product.price}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    ${product.originalPrice}
                  </span>
                </div>

                {/* View Details Button */}
                <Link href={`/product/details/${product.documentId}`}>
                  <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-green-600 group-hover:shadow-lg">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/products">
            <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              View All Products
              <TrendingUp className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
