'use client';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, User } from 'lucide-react';

export default function AuthenticatedOptions() {
  const router = useRouter();

  async function signOut() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Sign out error', error);
    } else {
      console.log('Sign out successful');
      router.prefetch('/');
      window.location.reload();
    }
  }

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
        className="flex items-center space-x-1 sm:space-x-2 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors duration-200 group"
      >
        <User className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Profile</span>
        <span className="sm:hidden">Account</span>
      </Link>
    </>
  );
}
