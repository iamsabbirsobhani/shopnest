'use client';

import Image from 'next/image';
import Link from 'next/link';
import AuthenticatedOptions from './components/options/AuthenticatedOptions';
import CartButton from '@/components/CartButton';
import { useEffect, useState } from 'react';
import {
  // Menu,
  X,
  User,
  Heart,
  ChevronRight,
  ShoppingBag,
  Home,
  Users,
  Baby,
} from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<{ email?: string; name?: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    // Check for demo user data in localStorage
    const checkDemoUser = () => {
      if (typeof window !== 'undefined') {
        const demoUser = localStorage.getItem('demoUser');
        if (demoUser) {
          try {
            const userData = JSON.parse(demoUser);
            // Ensure the user data has the required fields
            if (userData.email) {
              setUser(userData);
            } else {
              setUser(null);
            }
          } catch (error) {
            console.error('Navbar: Error parsing demo user data:', error);
            setUser(null);
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      }
    };

    checkDemoUser();

    // Listen for storage changes (when user logs in/out)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'demoUser') {
        checkDemoUser();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    // Also listen for custom events for same-tab updates
    const handleUserChange = () => {
      checkDemoUser();
    };

    // Listen for close mobile menu event
    const handleCloseMobileMenu = () => {
      setIsMobileMenuOpen(false);
    };

    // Check favorites count
    const checkFavoritesCount = () => {
      if (typeof window !== 'undefined') {
        try {
          const favorites = JSON.parse(
            localStorage.getItem('favorites') || '[]',
          );
          setFavoritesCount(favorites.length);
        } catch (error) {
          console.error('Error parsing favorites:', error);
          setFavoritesCount(0);
        }
      }
    };

    checkFavoritesCount();

    window.addEventListener('userAuthChange', handleUserChange);
    window.addEventListener('closeMobileMenu', handleCloseMobileMenu);
    window.addEventListener('favoritesChanged', checkFavoritesCount);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userAuthChange', handleUserChange);
      window.removeEventListener('closeMobileMenu', handleCloseMobileMenu);
      window.removeEventListener('favoritesChanged', checkFavoritesCount);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  if (loading) {
    return (
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        {/* Top Bar - Hidden on mobile */}
        <div className="hidden md:block bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-2 text-xs text-gray-600">
              <div className="flex space-x-4 sm:space-x-6">
                <Link
                  href="/"
                  className="hover:text-green-600 transition-colors"
                >
                  Sustainability
                </Link>
                <Link
                  href="/"
                  className="hover:text-green-600 transition-colors"
                >
                  Customer Service
                </Link>
                <Link
                  href="/"
                  className="hover:text-green-600 transition-colors"
                >
                  Newsletter
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="block">
                <Image
                  src="/images/buy-more-logo-2px.png"
                  alt="Buy More Logo"
                  width={120}
                  height={60}
                  className="h-8 sm:h-10 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <Link
                href="/all-products"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                All Products
              </Link>
              <Link
                href="/products/women"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                Women
              </Link>
              <Link
                href="/products/men"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                Men
              </Link>
              <Link
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                Kids
              </Link>
              <Link
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                Home
              </Link>
            </div>

            {/* Desktop Actions - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-4">
              {user?.email ? (
                <AuthenticatedOptions />
              ) : (
                <Link
                  href="/login"
                  className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
              )}

              <Link
                href="/favorites"
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors relative"
              >
                <Heart className="w-4 h-4" />
                <span>Favourites</span>
                {favoritesCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {favoritesCount > 99 ? '99+' : favoritesCount}
                  </span>
                )}
              </Link>

              <CartButton />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-3">
              <CartButton />
              <button
                onClick={toggleMobileMenu}
                className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-700 hover:text-green-600 transition-all duration-300 group"
                aria-label="Toggle mobile menu"
              >
                <div className="relative w-6 h-6">
                  <span
                    className={`absolute top-0 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                      isMobileMenuOpen
                        ? 'rotate-45 translate-y-2.5'
                        : 'translate-y-0'
                    }`}
                  ></span>
                  <span
                    className={`absolute top-2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                      isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                  ></span>
                  <span
                    className={`absolute top-4 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                      isMobileMenuOpen
                        ? '-rotate-45 -translate-y-2.5'
                        : 'translate-y-0'
                    }`}
                  ></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={closeMobileMenu}
        ></div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out md:hidden ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                <p className="text-xs text-gray-500">Explore our collection</p>
              </div>
            </div>
            <button
              onClick={closeMobileMenu}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Mobile Menu Content */}
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto">
              {/* Main Navigation */}
              <div className="p-6">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  Shop
                </h3>
                <div className="space-y-1">
                  <Link
                    href="/all-products"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium">All Products</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>

                  <Link
                    href="/products/women"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-pink-600" />
                      </div>
                      <span className="font-medium">Women</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>

                  <Link
                    href="/products/men"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="font-medium">Men</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>

                  <Link
                    href="/"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Baby className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="font-medium">Kids</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>

                  <Link
                    href="/"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Home className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="font-medium">Home</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>
                </div>
              </div>

              {/* User Actions */}
              <div className="px-6 pb-6">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  Account
                </h3>
                <div className="space-y-1">
                  {user?.email ? (
                    <div className="p-3 rounded-xl bg-green-50 border border-green-100">
                      <AuthenticatedOptions />
                    </div>
                  ) : (
                    <Link
                      href="/login"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                      onClick={closeMobileMenu}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                          <User className="w-4 h-4 text-green-600" />
                        </div>
                        <span className="font-medium">Sign In</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                    </Link>
                  )}

                  <Link
                    href="/favorites"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center relative">
                        <Heart className="w-4 h-4 text-red-600" />
                        {favoritesCount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                            {favoritesCount > 9 ? '9+' : favoritesCount}
                          </span>
                        )}
                      </div>
                      <span className="font-medium">Favourites</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>
                </div>
              </div>

              {/* Support Links */}
              <div className="px-6 pb-6">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  Support
                </h3>
                <div className="space-y-1">
                  <Link
                    href="/"
                    className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                    onClick={closeMobileMenu}
                  >
                    Sustainability
                  </Link>
                  <Link
                    href="/"
                    className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                    onClick={closeMobileMenu}
                  >
                    Customer Service
                  </Link>
                  <Link
                    href="/"
                    className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                    onClick={closeMobileMenu}
                  >
                    Newsletter
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Menu Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-2">
                  Need help? Contact us 24/7
                </p>
                <div className="flex justify-center space-x-4 text-xs">
                  <a
                    href="mailto:support@buymore.com"
                    className="text-green-600 hover:text-green-700"
                  >
                    Email Support
                  </a>
                  <a
                    href="tel:+1-800-BUYMORE"
                    className="text-green-600 hover:text-green-700"
                  >
                    Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden md:block bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-xs text-gray-600">
            <div className="flex space-x-4 sm:space-x-6">
              <Link href="/" className="hover:text-green-600 transition-colors">
                Sustainability
              </Link>
              <Link href="/" className="hover:text-green-600 transition-colors">
                Customer Service
              </Link>
              <Link href="/" className="hover:text-green-600 transition-colors">
                Newsletter
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 sm:py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="block">
              <Image
                src="/images/buy-more-logo-2px.png"
                alt="Buy More Logo"
                width={120}
                height={60}
                className="h-8 sm:h-10 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link
              href="/products/women"
              className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              Women
            </Link>
            <Link
              href="/products/men"
              className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              Men
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              Kids
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              Home
            </Link>
          </div>

          {/* Desktop Actions - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-4">
            {user?.email ? (
              <AuthenticatedOptions />
            ) : (
              <Link
                href="/login"
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
            )}

            <Link
              href="/favorites"
              className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>Favourites</span>
            </Link>

            <CartButton />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <CartButton />
            <button
              onClick={toggleMobileMenu}
              className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-700 hover:text-green-600 transition-all duration-300 group"
              aria-label="Toggle mobile menu"
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute top-0 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen
                      ? 'rotate-45 translate-y-2.5'
                      : 'translate-y-0'
                  }`}
                ></span>
                <span
                  className={`absolute top-2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                ></span>
                <span
                  className={`absolute top-4 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ${
                    isMobileMenuOpen
                      ? '-rotate-45 -translate-y-2.5'
                      : 'translate-y-0'
                  }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMobileMenu}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <p className="text-xs text-gray-500">Explore our collection</p>
            </div>
          </div>
          <button
            onClick={closeMobileMenu}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Mobile Menu Content */}
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto">
            {/* Main Navigation */}
            <div className="p-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Shop
              </h3>
              <div className="space-y-1">
                <Link
                  href="/all-products"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="font-medium">All Products</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>

                <Link
                  href="/products/women"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-pink-600" />
                    </div>
                    <span className="font-medium">Women</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>

                <Link
                  href="/products/men"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="font-medium">Men</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>

                <Link
                  href="/"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Baby className="w-4 h-4 text-purple-600" />
                    </div>
                    <span className="font-medium">Kids</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>

                <Link
                  href="/"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Home className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="font-medium">Home</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>
              </div>
            </div>

            {/* User Actions */}
            <div className="px-6 pb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Account
              </h3>
              <div className="space-y-1">
                {user?.email ? (
                  <div className="p-3 rounded-xl bg-green-50 border border-green-100">
                    <AuthenticatedOptions />
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                    onClick={closeMobileMenu}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <User className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium">Sign In</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                  </Link>
                )}

                <Link
                  href="/favorites"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-green-50 hover:text-green-700 transition-all duration-200 group"
                  onClick={closeMobileMenu}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <Heart className="w-4 h-4 text-red-600" />
                    </div>
                    <span className="font-medium">Favourites</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </Link>
              </div>
            </div>

            {/* Support Links */}
            <div className="px-6 pb-6">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Support
              </h3>
              <div className="space-y-1">
                <Link
                  href="/"
                  className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                  onClick={closeMobileMenu}
                >
                  Sustainability
                </Link>
                <Link
                  href="/"
                  className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                  onClick={closeMobileMenu}
                >
                  Customer Service
                </Link>
                <Link
                  href="/"
                  className="block p-3 rounded-xl hover:bg-gray-50 transition-all duration-200 text-sm"
                  onClick={closeMobileMenu}
                >
                  Newsletter
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-2">
                Need help? Contact us 24/7
              </p>
              <div className="flex justify-center space-x-4 text-xs">
                <a
                  href="mailto:support@buymore.com"
                  className="text-green-600 hover:text-green-700"
                >
                  Email Support
                </a>
                <a
                  href="tel:+1-800-BUYMORE"
                  className="text-green-600 hover:text-green-700"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
