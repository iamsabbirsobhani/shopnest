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
async function getProducts() {
  try {
    const response = await fetch(
      `${baseUrl}/api/products?populate[productImages]=true&populate[product_gender]=true&populate[product_type]=true`,
      { cache: 'no-store' },
    );
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Showcase Notice Component
function ShowcaseNotice() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-3 sm:p-6 mb-4 sm:mb-8">
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
        <div className="flex-shrink-0 flex justify-center sm:justify-start">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-semibold text-blue-900 mb-2">
            🚀 Demo Showcase - Full-Featured E-commerce Solution
          </h3>
          <p className="text-xs sm:text-sm text-blue-800 mb-3">
            This is a <strong>demonstration</strong> with sample data. When you
            purchase the complete web application, all functionalities will be
            fully operational with real data, user authentication, payment
            processing, and complete e-commerce features.
          </p>
          <div className="bg-white rounded-lg p-3 sm:p-4 border border-blue-200">
            <p className="text-xs sm:text-sm text-blue-700 mb-2">
              <strong>Ready to launch your own e-commerce platform?</strong>
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-blue-600">
              <svg
                className="w-4 h-4 hidden sm:block"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="font-medium text-xs sm:text-sm break-all">
                Contact: sabbirsobhani@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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

  return (
    <div>
      <ShowcaseNotice />
      <OrdersClient orders={orders} />
    </div>
  );
}
