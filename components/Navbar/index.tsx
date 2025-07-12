'use client';

import Image from 'next/image';
import Link from 'next/link';
import AuthenticatedOptions from './components/options/AuthenticatedOptions';
import CartButton from '@/components/CartButton';
import { useEffect, useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Menu, X, User, Heart } from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    };

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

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
                href="/register"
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
                className="p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-3 space-y-3">
              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                <Link
                  href="/products/women"
                  className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Women
                </Link>
                <Link
                  href="/products/men"
                  className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Men
                </Link>
                <Link
                  href="/"
                  className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Kids
                </Link>
                <Link
                  href="/"
                  className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Home
                </Link>
              </div>

              {/* Mobile Action Links */}
              <div className="pt-3 border-t border-gray-200 space-y-2">
                {user?.email ? (
                  <div className="py-2">
                    <AuthenticatedOptions />
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center space-x-2 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                    onClick={closeMobileMenu}
                  >
                    <User className="w-5 h-5" />
                    <span>Sign In</span>
                  </Link>
                )}

                <Link
                  href="/register"
                  className="flex items-center space-x-2 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  <Heart className="w-5 h-5" />
                  <span>Favourites</span>
                </Link>
              </div>

              {/* Mobile Top Bar Links */}
              <div className="pt-3 border-t border-gray-200 space-y-2">
                <Link
                  href="/"
                  className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Sustainability
                </Link>
                <Link
                  href="/"
                  className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Customer Service
                </Link>
                <Link
                  href="/"
                  className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  Newsletter
                </Link>
              </div>
            </div>
          </div>
        )}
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
              href="/register"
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
              className="p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            {/* Mobile Navigation Links */}
            <div className="space-y-2">
              <Link
                href="/products/women"
                className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Women
              </Link>
              <Link
                href="/products/men"
                className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Men
              </Link>
              <Link
                href="/"
                className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Kids
              </Link>
              <Link
                href="/"
                className="block py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </div>

            {/* Mobile Action Links */}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              {user?.email ? (
                <div className="py-2">
                  <AuthenticatedOptions />
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center space-x-2 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                  onClick={closeMobileMenu}
                >
                  <User className="w-5 h-5" />
                  <span>Sign In</span>
                </Link>
              )}

              <Link
                href="/register"
                className="flex items-center space-x-2 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                <Heart className="w-5 h-5" />
                <span>Favourites</span>
              </Link>
            </div>

            {/* Mobile Top Bar Links */}
            <div className="pt-3 border-t border-gray-200 space-y-2">
              <Link
                href="/"
                className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Sustainability
              </Link>
              <Link
                href="/"
                className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Customer Service
              </Link>
              <Link
                href="/"
                className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                onClick={closeMobileMenu}
              >
                Newsletter
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
