'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import AuthenticatedOptions from './components/options/AuthenticatedOptions';
import CartButton from '@/components/CartButton';
import { useEffect, useState } from 'react';
import {
  X,
  User,
  Heart,
  Menu,
  Search,
  Sparkles,
  Home,
  Users,
  Grid3x3,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string; name?: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleFavoritesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('favoritesReturnUrl', window.location.pathname);
      router.push('/favorites');
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkDemoUser = () => {
      if (typeof window !== 'undefined') {
        const demoUser = localStorage.getItem('demoUser');
        if (demoUser) {
          try {
            const userData = JSON.parse(demoUser);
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

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'demoUser') {
        checkDemoUser();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    const handleUserChange = () => {
      checkDemoUser();
    };

    const handleCloseMobileMenu = () => {
      setIsMobileMenuOpen(false);
    };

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

  const navLinks = [
    { href: '/products/women', label: 'Women', icon: Users, color: 'pink' },
    { href: '/products/men', label: 'Men', icon: Users, color: 'blue' },
    { href: '/all-products', label: 'All Products', icon: Grid3x3, color: 'purple' },
    { href: '/', label: 'Home', icon: Home, color: 'orange' },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      pink: 'bg-pink-500/10 text-pink-600 border-pink-200',
      blue: 'bg-blue-500/10 text-blue-600 border-blue-200',
      purple: 'bg-purple-500/10 text-purple-600 border-purple-200',
      orange: 'bg-orange-500/10 text-orange-600 border-orange-200',
    };
    return colors[color] || colors.purple;
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-[9997] transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50'
          : 'bg-white/95 backdrop-blur-md shadow-sm'
      }`}
    >
      {/* Top Announcement Bar */}
      <div className="hidden lg:block bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-6 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3" />
              <span>Free Shipping on Orders Over $50</span>
            </div>
            <span className="hidden xl:inline">|</span>
            <span className="hidden xl:inline">New Collection Available Now</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <svg
                width="220"
                height="54"
                viewBox="0 0 500 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 sm:h-12 md:h-14 w-auto"
              >
                <defs>
                  <linearGradient
                    id="brandGradient"
                    x1="0"
                    y1="0"
                    x2="100"
                    y2="100"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FF4D4D" />
                    <stop offset="1" stopColor="#F9CB28" />
                  </linearGradient>
                  <linearGradient
                    id="leafGradient"
                    x1="0"
                    y1="0"
                    x2="100"
                    y2="100"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#10B981" />
                    <stop offset="1" stopColor="#34D399" />
                  </linearGradient>
                </defs>
                <g transform="translate(20, 10)">
                  <path
                    d="M25 35 C 25 20, 35 10, 50 10 C 65 10, 75 20, 75 35 L 75 70 C 75 85, 65 95, 50 95 C 35 95, 25 85, 25 70 Z"
                    fill="url(#brandGradient)"
                  />
                  <path
                    d="M35 35 C 35 15, 65 15, 65 35"
                    stroke="white"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M60 20 Q 75 10, 85 25 Q 70 35, 60 20 Z"
                    fill="url(#leafGradient)"
                  />
                  <path
                    d="M40 65 Q 50 75 60 65"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeOpacity="0.4"
                  />
                </g>
                <g transform="translate(110, 72)">
                  <text
                    fontFamily="sans-serif"
                    fontWeight="800"
                    fontSize="64"
                    fill="#1F2937"
                    letterSpacing="-2"
                  >
                    Shop
                  </text>
                  <text
                    x="165"
                    fontFamily="sans-serif"
                    fontWeight="600"
                    fontSize="64"
                    fill="#4B5563"
                    letterSpacing="-2"
                  >
                    Nest
                  </text>
                  <circle cx="300" cy="-5" r="5" fill="#F59E0B" />
                </g>
              </svg>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative px-4 py-2 rounded-xl transition-all duration-200 hover:bg-gray-50"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4 text-gray-600 group-hover:text-purple-600 transition-colors" />
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-purple-600 transition-colors">
                      {link.label}
                    </span>
                  </motion.div>
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                    layoutId="navbar-indicator"
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-purple-600 transition-all duration-200"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            {/* User Account */}
            {user?.email ? (
              <AuthenticatedOptions />
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-purple-600 transition-all duration-200 group"
              >
                <User className="w-5 h-5" />
                <span className="text-sm font-semibold">Sign In</span>
              </Link>
            )}

            {/* Favorites */}
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              href="/favorites"
              onClick={handleFavoritesClick}
              className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-red-500 transition-all duration-200 cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg"
                >
                  {favoritesCount > 99 ? '99+' : favoritesCount}
                </motion.span>
              )}
            </motion.a>

            {/* Cart */}
            <CartButton />
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <CartButton />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleMobileMenu}
              className="p-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="hidden lg:block overflow-hidden border-t border-gray-200"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products, brands, and more..."
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu - Rendered via Portal */}
      {mounted &&
        typeof window !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isMobileMenuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={closeMobileMenu}
                  className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998] lg:hidden"
                />

                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-[9999] lg:hidden overflow-y-auto"
                  style={{ isolation: 'isolate' }}
                >
              {/* Mobile Menu Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
                <div className="flex items-center justify-between mb-4">
                  <Link href="/" onClick={closeMobileMenu}>
                    <svg
                      width="180"
                      height="45"
                      viewBox="0 0 500 120"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-auto"
                    >
                      <defs>
                        <linearGradient
                          id="brandGradientMobile"
                          x1="0"
                          y1="0"
                          x2="100"
                          y2="100"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#FF4D4D" />
                          <stop offset="1" stopColor="#F9CB28" />
                        </linearGradient>
                        <linearGradient
                          id="leafGradientMobile"
                          x1="0"
                          y1="0"
                          x2="100"
                          y2="100"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#10B981" />
                          <stop offset="1" stopColor="#34D399" />
                        </linearGradient>
                      </defs>
                      <g transform="translate(20, 10)">
                        <path
                          d="M25 35 C 25 20, 35 10, 50 10 C 65 10, 75 20, 75 35 L 75 70 C 75 85, 65 95, 50 95 C 35 95, 25 85, 25 70 Z"
                          fill="url(#brandGradientMobile)"
                        />
                        <path
                          d="M35 35 C 35 15, 65 15, 65 35"
                          stroke="white"
                          strokeWidth="8"
                          strokeLinecap="round"
                          fill="none"
                        />
                        <path
                          d="M60 20 Q 75 10, 85 25 Q 70 35, 60 20 Z"
                          fill="url(#leafGradientMobile)"
                        />
                        <path
                          d="M40 65 Q 50 75 60 65"
                          stroke="white"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeOpacity="0.4"
                        />
                      </g>
                      <g transform="translate(110, 72)">
                        <text
                          fontFamily="sans-serif"
                          fontWeight="800"
                          fontSize="64"
                          fill="#1F2937"
                          letterSpacing="-2"
                        >
                          Shop
                        </text>
                        <text
                          x="165"
                          fontFamily="sans-serif"
                          fontWeight="600"
                          fontSize="64"
                          fill="#4B5563"
                          letterSpacing="-2"
                        >
                          Nest
                        </text>
                        <circle cx="300" cy="-5" r="5" fill="#F59E0B" />
                      </g>
                    </svg>
                  </Link>
                  <button
                    onClick={closeMobileMenu}
                    className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
                  />
                </div>
              </div>

              {/* Mobile Menu Content */}
              <div className="p-6 space-y-6">
                {/* Navigation Links */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    Shop
                  </h3>
                  <div className="space-y-2">
                    {navLinks.map((link, index) => {
                      const Icon = link.icon;
                      return (
                        <motion.div
                          key={link.href}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Link
                            href={link.href}
                            onClick={closeMobileMenu}
                            className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 hover:scale-[1.02] ${getColorClasses(
                              link.color,
                            )}`}
                          >
                            <div className={`p-2 rounded-lg ${getColorClasses(link.color)}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-semibold flex-1">{link.label}</span>
                            <ChevronDown className="w-4 h-4 rotate-[-90deg] opacity-50" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Account Section */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    Account
                  </h3>
                  <div className="space-y-2">
                    {user?.email ? (
                      <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200">
                        <AuthenticatedOptions />
                      </div>
                    ) : (
                      <Link
                        href="/login"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-200"
                      >
                        <div className="p-2 rounded-lg bg-green-100 text-green-600">
                          <User className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">Sign In</span>
                        <ChevronDown className="w-4 h-4 rotate-[-90deg] opacity-50 ml-auto" />
                      </Link>
                    )}

                    <a
                      href="/favorites"
                      onClick={(e) => {
                        e.preventDefault();
                        closeMobileMenu();
                        if (typeof window !== 'undefined') {
                          sessionStorage.setItem(
                            'favoritesReturnUrl',
                            window.location.pathname,
                          );
                          router.push('/favorites');
                        }
                      }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 transition-all duration-200 relative cursor-pointer"
                    >
                      <div className="p-2 rounded-lg bg-red-100 text-red-600 relative">
                        <Heart className="w-5 h-5" />
                        {favoritesCount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                            {favoritesCount > 9 ? '9+' : favoritesCount}
                          </span>
                        )}
                      </div>
                      <span className="font-semibold">Favourites</span>
                      <ChevronDown className="w-4 h-4 rotate-[-90deg] opacity-50 ml-auto" />
                    </a>
                  </div>
                </div>

                {/* Support Links */}
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                    Support
                  </h3>
                  <div className="space-y-2">
                    {['Sustainability', 'Customer Service', 'Newsletter'].map(
                      (item, index) => (
                        <Link
                          key={item}
                          href="/"
                          onClick={closeMobileMenu}
                          className="block p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm text-gray-600"
                        >
                          {item}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Menu Footer */}
              <div className="sticky bottom-0 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-gray-200 p-6 mt-auto">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-3 font-medium">
                    Need help? We're here 24/7
                  </p>
                  <div className="flex justify-center gap-4">
                    <a
                      href="mailto:support@shopnest.com"
                      className="text-xs text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      Email
                    </a>
                    <span className="text-gray-300">|</span>
                    <a
                      href="tel:+1-800-SHOPNEST"
                      className="text-xs text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      Call Us
                    </a>
                  </div>
                </div>
              </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </motion.nav>
  );
}
