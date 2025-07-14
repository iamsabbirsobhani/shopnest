'use client';
import Link from 'next/link';
import { LogOut, User } from 'lucide-react';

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
    <>
      {/* Sign Out Button */}
      <button
        onClick={() => signOut()}
        className="flex items-center space-x-1 sm:space-x-2 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors duration-200 group"
      >
        <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Sign Out</span>
        <span className="sm:hidden">Logout</span>
      </button>

      {/* Profile Link */}
      <Link
        href="/user/profile/details"
        onClick={handleProfileClick}
        className="flex items-center space-x-1 sm:space-x-2 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors duration-200 group"
      >
        <User className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Profile</span>
        <span className="sm:hidden">Account</span>
      </Link>
    </>
  );
}
