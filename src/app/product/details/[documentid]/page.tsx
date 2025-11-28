import React from 'react';
import { Metadata } from 'next';
import ProductDetailsWrapper from './ProductDetailsWrapper';

// Use Next.js API routes (relative path) instead of Django backend
const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';

type Props = {
  params: Promise<{ documentid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { documentid } = await params;

  try {
    console.log('Generating metadata for ID:', documentid);

    // Try to fetch product data for metadata, but don't fail if it doesn't work
    let product = null;
    try {
      const response = await fetch(`${baseUrl}/api/products/${documentid}/`, {
        cache: 'no-store',
        // Add timeout to prevent hanging
        signal: AbortSignal.timeout(5000), // 5 second timeout
      });

      if (response.ok) {
        const responseData = await response.json();
        // Handle wrapped response format { success: true, data: product }
        product = responseData.data || responseData;
        console.log(
          'Product fetched successfully for metadata:',
          product?.name,
        );
      } else {
        console.log('API not available for metadata, using fallback');
      }
    } catch (error) {
      console.log(
        'API not available for metadata, using fallback:',
        error instanceof Error ? error.message : String(error),
      );
    }

    // If we have product data, use it for rich metadata
    if (product && product.id) {
      const productName = product.name || 'Premium Product';
      const productPrice = parseFloat(product.price) || 0;
      const originalPrice =
        product.discount > 0
          ? Math.round(productPrice * (1 + product.discount / 100))
          : Math.round(productPrice * 1.2);
      const discountPercentage =
        product.discount ||
        Math.round(((originalPrice - productPrice) / originalPrice) * 100);
      const productDescription =
        product.description ||
        `Discover ${productName} - Premium quality fashion item with exceptional comfort and modern design.`;
      const productGender = product.gender || '';
      const productType = product.category_name || '';
      const productBrand = product.brand_name || 'Buy More';

      // Get the best quality image for social media
      const productImage = product.images?.[0] || product.primary_image;
      const imageUrl =
        productImage?.image_url ||
        'https://buymore.com/images/default-product.jpg';

      // Create optimized title and description
      const seoTitle = `${productName} - ${productGender} ${productType} | Buy More`;
      const seoDescription = `${productDescription} ${productGender} ${productType} available at $${productPrice}. ${
        discountPercentage > 0
          ? `Save ${discountPercentage}% off original price.`
          : ''
      } Free shipping on orders over $50.`;

      // Create keywords
      const keywords = [
        productName,
        productGender,
        productType,
        productBrand,
        'fashion',
        'clothing',
        'online shopping',
        'premium quality',
        'free shipping',
        'buy more',
      ]
        .filter(Boolean)
        .join(', ');

      return {
        title: seoTitle,
        description: seoDescription,
        keywords: keywords,
        authors: [{ name: 'Buy More' }],
        creator: 'Buy More',
        publisher: 'Buy More',
        formatDetection: {
          email: false,
          address: false,
          telephone: false,
        },
        metadataBase: new URL('https://buymore.com'),
        alternates: {
          canonical: `https://buymore.com/product/details/${documentid}`,
        },
        openGraph: {
          title: seoTitle,
          description: seoDescription,
          type: 'website',
          url: `https://buymore.com/product/details/${documentid}`,
          siteName: 'Buy More',
          locale: 'en_US',
          images: [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: `${productName} - ${productGender} ${productType}`,
              type: 'image/jpeg',
            },
          ],
        },
        twitter: {
          card: 'summary_large_image',
          title: seoTitle,
          description: seoDescription,
          images: [imageUrl],
          creator: '@buymore',
          site: '@buymore',
        },
        other: {
          'product:price:amount': productPrice.toString(),
          'product:price:currency': 'USD',
          'product:availability': 'in stock',
          'product:brand': productBrand,
          'product:category': productType,
          'product:condition': 'new',
          'product:retailer_item_id': documentid,
          'product:price:original_amount': originalPrice.toString(),
          'product:price:discount_percentage': discountPercentage.toString(),
        },
        robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
        verification: {
          google: 'your-google-verification-code',
          yandex: 'your-yandex-verification-code',
          yahoo: 'your-yahoo-verification-code',
        },
      };
    }

    // Fallback metadata when API is not available
    return {
      title: `Product ${documentid} | Buy More`,
      description:
        'Discover premium fashion items at Buy More. Shop the latest trends in clothing, accessories, and more.',
      keywords: 'fashion, clothing, online shopping, premium quality, buy more',
      authors: [{ name: 'Buy More' }],
      creator: 'Buy More',
      publisher: 'Buy More',
      formatDetection: {
        email: false,
        address: false,
        telephone: false,
      },
      metadataBase: new URL('https://buymore.com'),
      alternates: {
        canonical: `https://buymore.com/product/details/${documentid}`,
      },
      openGraph: {
        title: `Product ${documentid} | Buy More`,
        description:
          'Discover premium fashion items at Buy More. Shop the latest trends in clothing, accessories, and more.',
        type: 'website',
        url: `https://buymore.com/product/details/${documentid}`,
        siteName: 'Buy More',
        locale: 'en_US',
        images: [
          {
            url: 'https://buymore.com/images/default-product.jpg',
            width: 1200,
            height: 630,
            alt: 'Buy More - Premium Fashion',
            type: 'image/jpeg',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `Product ${documentid} | Buy More`,
        description:
          'Discover premium fashion items at Buy More. Shop the latest trends in clothing, accessories, and more.',
        images: ['https://buymore.com/images/default-product.jpg'],
        creator: '@buymore',
        site: '@buymore',
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Product Details | Buy More',
      description: 'Discover premium fashion items at Buy More.',
    };
  }
}

export default async function ProductDetails({ params }: Props) {
  const { documentid } = await params;

  return <ProductDetailsWrapper productId={documentid} />;
}
