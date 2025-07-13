'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  Suspense,
} from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { RouteLoadingSpinner } from '@/components/LoadingSpinner';

interface RouteLoadingContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const RouteLoadingContext = createContext<RouteLoadingContextType | undefined>(
  undefined,
);

export function useRouteLoading() {
  const context = useContext(RouteLoadingContext);
  if (context === undefined) {
    throw new Error(
      'useRouteLoading must be used within a RouteLoadingProvider',
    );
  }
  return context;
}

function RouteLoadingProviderContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Show loading when route changes
    setIsLoading(true);

    // Hide loading after a short delay to ensure smooth transition
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return (
    <RouteLoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
      {isLoading && <RouteLoadingSpinner />}
    </RouteLoadingContext.Provider>
  );
}

export default function RouteLoadingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <RouteLoadingProviderContent>{children}</RouteLoadingProviderContent>
    </Suspense>
  );
}
