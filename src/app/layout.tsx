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
  title: 'Buy More – Modern E-commerce & Software Solutions by Sabbir Sobhani',
  description:
    'Get your own modern, manageable, and beautiful e-commerce or custom software solution, designed and engineered by Sabbir Sobhani. Web, mobile, desktop – you dream it, I build it!',
  openGraph: {
    title:
      'Buy More – Modern E-commerce & Software Solutions by Sabbir Sobhani',
    description:
      'Get your own modern, manageable, and beautiful e-commerce or custom software solution, designed and engineered by Sabbir Sobhani. Web, mobile, desktop – you dream it, I build it!',
    url: 'https://yourdomain.com/', // TODO: Replace with your real domain
    siteName: 'Buy More',
    images: [
      {
        url: 'https://yourdomain.com/images/buy-more-logo.png', // TODO: Replace with your real domain
        width: 600,
        height: 600,
        alt: 'Buy More Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Buy More – Modern E-commerce & Software Solutions by Sabbir Sobhani',
    description:
      'Get your own modern, manageable, and beautiful e-commerce or custom software solution, designed and engineered by Sabbir Sobhani. Web, mobile, desktop – you dream it, I build it!',
    images: [
      'https://yourdomain.com/images/buy-more-logo.png', // TODO: Replace with your real domain
    ],
    creator: '@sabbirsobhani',
  },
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
