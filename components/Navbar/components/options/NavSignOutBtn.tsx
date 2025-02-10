'use client';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function NavSignOutBtn() {
  const router = useRouter();
  async function signOut() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Sign out error', error);
    } else {
      console.log('Sign out successful');
      router.push('/');
      router.prefetch('/');
      window.location.reload();
    }
  }
  return (
    <li className="m-2">
      <button
        onClick={() => signOut()}
        className="flex w-fit items-center group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-6 mr-1"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"
          />
        </svg>

        <p className="w-fit group-hover:underline underline-offset-2">
          Sign Out
        </p>
      </button>
    </li>
  );
}
