import React from 'react';
import { Metadata } from 'next';
import ProductDetailsClient from './ProductDetailsClient';

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

type Props = {
  params: Promise<{ documentid: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { documentid } = await params;

  try {
    const response = await fetch(
      `${baseUrl}/api/products?filters[documentId][$eq]=${documentid}&populate=*`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    const product = data.data?.[0];

    if (!product) {
      return {
        title: 'Product Not Found | Buy More',
        description:
          'The requested product could not be found. Browse our collection of premium fashion items.',
        openGraph: {
          title: 'Product Not Found | Buy More',
          description:
            'The requested product could not be found. Browse our collection of premium fashion items.',
          type: 'website',
          url: `https://buymore.com/product/details/${documentid}`,
          siteName: 'Buy More',
        },
        twitter: {
          card: 'summary',
          title: 'Product Not Found | Buy More',
          description:
            'The requested product could not be found. Browse our collection of premium fashion items.',
        },
      };
    }

    // Extract product details
    const productName = product.productName || 'Premium Product';
    const productPrice = product.productPrice || 0;
    const originalPrice = Math.round(productPrice * 1.2);
    const discountPercentage = Math.round(
      ((originalPrice - productPrice) / originalPrice) * 100,
    );
    const productDescription =
      product.ProductDescriptions?.[0]?.children?.[0]?.text ||
      `Discover ${productName} - Premium quality fashion item with exceptional comfort and modern design.`;
    const productGender = product.product_gender?.GenderName || '';
    const productType = product.product_type?.productTypeName || '';
    const productBrand =
      product.productBrand?.[0]?.children?.[0]?.text || 'Buy More';

    // Get the best quality image for social media
    const productImage = product.productImages?.[0];
    const imageUrl =
      productImage?.formats?.large?.url ||
      productImage?.formats?.medium?.url ||
      productImage?.url ||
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
        type: 'product',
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
        price: {
          amount: productPrice.toString(),
          currency: 'USD',
        },
        availability: 'in stock',
        brand: productBrand,
        category: productType,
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
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Product Details | Buy More',
      description:
        'Discover premium fashion items at Buy More. Quality clothing for every style and occasion.',
      openGraph: {
        title: 'Product Details | Buy More',
        description:
          'Discover premium fashion items at Buy More. Quality clothing for every style and occasion.',
        type: 'website',
        url: `https://buymore.com/product/details/${documentid}`,
        siteName: 'Buy More',
      },
      twitter: {
        card: 'summary',
        title: 'Product Details | Buy More',
        description:
          'Discover premium fashion items at Buy More. Quality clothing for every style and occasion.',
      },
    };
  }
}

const getProduct = async (documentId: string) => {
  try {
    const response = await fetch(
      `${baseUrl}/api/products?filters[documentId][$eq]=${documentId}&populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return { data: [] };
  }
};

const getInventories = async (documentId: string) => {
  try {
    const response = await fetch(
      `${baseUrl}/api/inventories?filters[product][documentId][$eq]=${documentId}&populate=*`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching inventories:', error);
    return { data: [] };
  }
};

export default async function ProductDetails({ params }: Props) {
  const { documentid } = await params;
  const product = await getProduct(documentid);
  const inventories = await getInventories(documentid);

  if (!product.data || product.data.length === 0) {
    return <div>Product not found</div>;
  }

  return <ProductDetailsClient product={product} inventories={inventories} />;
}
