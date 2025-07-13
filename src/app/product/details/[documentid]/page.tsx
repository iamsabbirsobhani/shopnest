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

    return {
      title: product?.productName || 'Product Details',
      description: product?.productName || 'Product Details',
    };
  } catch {
    return {
      title: 'Product Details',
      description: 'Product Details',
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
