'use client';
import Link from 'next/link';
import { LogOut, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AuthenticatedOptions() {
  function signOut() {
    // Clear demo user data from localStorage
    localStorage.removeItem('demoUser');

    // Dispatch custom event to notify other components
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('userAuthChange'));
    }

    // Redirect to home page
    window.location.href = '/';
  }

  const handleProfileClick = () => {
    // Dispatch custom event to close mobile menu
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('closeMobileMenu'));
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Profile Link */}
      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link
          href="/user/profile/details"
          onClick={handleProfileClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-purple-600 transition-all duration-200 group"
        >
          <User className="w-5 h-5" />
          <span className="text-sm font-semibold">Profile</span>
        </Link>
      </motion.div>

      {/* Sign Out Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => signOut()}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-50 to-pink-50 hover:from-red-100 hover:to-pink-100 text-red-600 hover:text-red-700 transition-all duration-200 group border border-red-200"
      >
        <LogOut className="w-5 h-5" />
        <span className="text-sm font-semibold">Sign Out</span>
      </motion.button>
    </div>
  );
}
