'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  ShoppingCart,
  Star,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartActions } from '@/store/hooks';
import { useToast } from '@/components/Toast/ToastContext';
import { motion } from 'framer-motion';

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
    documentId: '1341',
    name: 'Premium Cotton T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: '/featureProducts/tshirt.png',
    rating: 4.8,
    reviews: 124,
    isNew: true,
    isHot: false,
    discount: 25,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    documentId: '982',
    name: 'Slim Fit Jeans',
    price: 79.99,
    originalPrice: 99.99,
    image: '/featureProducts/jeans.png',
    rating: 4.9,
    reviews: 89,
    isNew: false,
    isHot: true,
    discount: 20,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    documentId: '1612',
    name: 'Casual Blazer',
    price: 129.99,
    originalPrice: 159.99,
    image: '/featureProducts/blazer.png',
    rating: 4.7,
    reviews: 67,
    isNew: true,
    isHot: false,
    discount: 19,
    gradient: 'from-rose-500 to-red-500',
  },
  {
    id: 4,
    documentId: '1098',
    name: 'Summer Dress',
    price: 59.99,
    originalPrice: 79.99,
    image: '/featureProducts/summer.png',
    rating: 4.6,
    reviews: 156,
    isNew: false,
    isHot: true,
    discount: 25,
    gradient: 'from-pink-500 to-rose-500',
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
        const updatedFavorites = favorites.filter(
          (item: FavoriteItem) => item.documentId !== documentId,
        );
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        setWishlist((prev) => prev.filter((id) => id !== documentId));
        showToast('Removed from favorites', 'info');
      } else {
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
        showToast('Added to favorites! ❤️', 'success');
      }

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
        size: 'M',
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
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-white to-gray-50">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Brand Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: 'spring' }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-4 sm:px-5 py-2 rounded-full text-sm font-semibold mb-5 shadow-md"
          >
            <Flame className="w-4 h-4" />
            <span className="font-bold">ShopNest</span>
            <span className="hidden sm:inline">Trending</span>
          </motion.div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
              Trending Now
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most popular products loved by customers worldwide
          </p>
        </motion.div>

        {/* Products Grid - Equal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 h-full flex flex-col">
                {/* Product Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-gray-100">
                  <Link href={`/product/details/${product.documentId}`}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </Link>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="bg-green-500 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md">
                        NEW
                      </span>
                    )}
                    {product.isHot && (
                      <span className="bg-red-500 text-white px-2.5 py-1 rounded-full text-xs font-bold shadow-md">
                        🔥 HOT
                      </span>
                    )}
                  </div>

                  {/* Discount Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-md">
                      -{product.discount}%
                    </span>
                  </div>

                  {/* Action Buttons - Show on Hover */}
                  <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(
                          product.documentId,
                          product.name,
                          product.price,
                          product.image,
                        );
                      }}
                      disabled={isAddingToFavorites === product.documentId}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                        wishlist.includes(product.documentId)
                          ? 'bg-red-500 text-white'
                          : 'bg-white text-gray-600 hover:bg-red-500 hover:text-white'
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
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleAddToCart(
                          product.documentId,
                          product.name,
                          product.price,
                          product.image,
                        );
                      }}
                      disabled={isAddingToCart === product.documentId}
                      className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg disabled:opacity-75"
                    >
                      {isAddingToCart === product.documentId ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <ShoppingCart className="w-5 h-5" />
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5 flex-1 flex flex-col">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex gap-0.5">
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
                    <span className="text-xs text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Product Name */}
                  <Link href={`/product/details/${product.documentId}`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors cursor-pointer line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4 mt-auto">
                    <span className="text-2xl font-extrabold text-gray-900">
                      ${product.price}
                    </span>
                    <span className="text-base text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  </div>

                  {/* View Details Button */}
                  <Link href={`/product/details/${product.documentId}`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16"
        >
          <Link href="/all-products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 text-white font-bold text-base sm:text-lg rounded-full shadow-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore All Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-600 via-red-600 to-orange-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
