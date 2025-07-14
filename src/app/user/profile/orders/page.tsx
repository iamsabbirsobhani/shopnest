import { createClient } from '@/utils/supabase/server';
import OrdersClient from './OrdersClient';
import { Order } from '@/types';

interface ProductData {
  documentId: string;
  productName: string;
  productPrice: number;
  productImages?: Array<{ url: string }>;
  product_type?: { productTypeName: string };
  product_gender?: { GenderName: string };
}

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || 'https://apistorehub.azurewebsites.net';

// Function to fetch products from the database
async function getProducts(): Promise<ProductData[]> {
  try {
    const response = await fetch(
      `${baseUrl}/api/products?populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    return (data.data || []) as ProductData[];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function Orders() {
  const supabase = await createClient();
  await supabase.auth.getUser();

  // Fetch real products from database
  const products = await getProducts();

  // Create orders from real products (randomly selecting some)
  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-2024-001',
      orderDate: '2024-01-15',
      status: 'delivered',
      totalAmount: products
        .slice(0, 2)
        .reduce(
          (sum: number, product: ProductData) => sum + product.productPrice,
          0,
        ),
      shippingAddress: '123 Main St, New York, NY 10001',
      billingAddress: '123 Main St, New York, NY 10001',
      paymentMethod: 'Credit Card (****1234)',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-20',
      items: products
        .slice(0, 2)
        .map((product: ProductData, index: number) => ({
          id: `${index + 1}`,
          productId: product.documentId,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImages?.[0]?.url || '/hero/1.png',
          quantity: Math.floor(Math.random() * 3) + 1,
          size: ['S', 'M', 'L', 'XL'][Math.floor(Math.random() * 4)],
          color: ['Blue', 'Black', 'White', 'Gray'][
            Math.floor(Math.random() * 4)
          ],
        })),
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-002',
      orderDate: '2024-01-10',
      status: 'shipped',
      totalAmount: products[2]?.productPrice || 89.99,
      shippingAddress: '456 Oak Ave, Los Angeles, CA 90210',
      billingAddress: '456 Oak Ave, Los Angeles, CA 90210',
      paymentMethod: 'PayPal',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-01-18',
      items: products
        .slice(2, 3)
        .map((product: ProductData, index: number) => ({
          id: `${index + 3}`,
          productId: product.documentId,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImages?.[0]?.url || '/hero/2.png',
          quantity: 1,
          size: ['S', 'M', 'L'][Math.floor(Math.random() * 3)],
          color: ['Floral', 'Blue', 'Pink'][Math.floor(Math.random() * 3)],
        })),
    },
    {
      id: '3',
      orderNumber: 'ORD-2024-003',
      orderDate: '2024-01-05',
      status: 'processing',
      totalAmount: products
        .slice(3, 6)
        .reduce(
          (sum: number, product: ProductData) => sum + product.productPrice,
          0,
        ),
      shippingAddress: '789 Pine St, Chicago, IL 60601',
      billingAddress: '789 Pine St, Chicago, IL 60601',
      paymentMethod: 'Credit Card (****5678)',
      items: products
        .slice(3, 6)
        .map((product: ProductData, index: number) => ({
          id: `${index + 6}`,
          productId: product.documentId,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImages?.[0]?.url || '/insta/1.jpg',
          quantity: 1,
          size: ['S', 'M', 'L', 'XL'][Math.floor(Math.random() * 4)],
          color: ['Gray', 'White', 'Black'][Math.floor(Math.random() * 3)],
        })),
    },
    {
      id: '4',
      orderNumber: 'ORD-2024-004',
      orderDate: '2024-01-01',
      status: 'cancelled',
      totalAmount: products[6]?.productPrice || 79.99,
      shippingAddress: '321 Elm St, Miami, FL 33101',
      billingAddress: '321 Elm St, Miami, FL 33101',
      paymentMethod: 'Credit Card (****9012)',
      items: products
        .slice(6, 7)
        .map((product: ProductData, index: number) => ({
          id: `${index + 9}`,
          productId: product.documentId,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImages?.[0]?.url || '/insta/2.jpg',
          quantity: 1,
          size: ['S', 'M', 'L'][Math.floor(Math.random() * 3)],
          color: ['Navy', 'Black', 'Brown'][Math.floor(Math.random() * 3)],
        })),
    },
  ];

  return <OrdersClient orders={orders} />;
}
