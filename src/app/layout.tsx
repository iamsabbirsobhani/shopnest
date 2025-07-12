import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Providers } from '@/src/app/providers';
import Navbar from '@/components/Navbar';
import localFont from 'next/font/local';
import Footer from '@/components/Footer';
import { HeroProviders } from './HeroProviders';
import Cart from '@/components/Cart';
import { ToastProvider } from '@/components/Toast/ToastContext';
import RouteLoadingProvider from '@/components/RouteLoadingProvider';

export const metadata: Metadata = {
  title: 'Buy More',
  description: 'Buy More',
};

const hmSansRegular = localFont({
  src: './fonts/HM-Sans-Regular.ttf',
  display: 'swap',
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${hmSansRegular.className} `}>
        <HeroProviders>
          <Providers>
            <ToastProvider>
              <RouteLoadingProvider>
                <Navbar />
                <div>{children}</div>
                <Footer />
                <Cart />
              </RouteLoadingProvider>
            </ToastProvider>
          </Providers>
        </HeroProviders>
      </body>
    </html>
  );
}
