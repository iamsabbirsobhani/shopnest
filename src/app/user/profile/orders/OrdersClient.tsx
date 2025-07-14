'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  User,
  Heart,
  ShoppingBag,
  Settings,
  ArrowRight,
  Package,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  MapPin,
  CreditCard,
  Calendar,
  Eye,
  Download,
  Star,
} from 'lucide-react';
import { Order } from '@/types';

export default function OrdersClient({ orders }: { orders: Order[] }) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showModal, setShowModal] = useState(false);

  const navigationItems = [
    {
      icon: <User className="w-5 h-5" />,
      label: 'Profile',
      href: '/user/profile/details',
      active: false,
      description: 'Account information and settings',
    },
    {
      icon: <Heart className="w-5 h-5" />,
      label: 'Wishlists',
      href: '/user/profile/wishlists',
      active: false,
      description: 'Your saved items and favorites',
    },
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      label: 'Orders',
      href: '/user/profile/orders',
      active: true,
      description: 'Order history and tracking',
    },
  ];

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-500" />;
      case 'processing':
        return <RefreshCw className="w-5 h-5 text-yellow-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-orange-500" />;
      case 'cancelled':
      case 'refunded':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'pending':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'cancelled':
      case 'refunded':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const totalOrders = orders.length;
  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const activeOrders = orders.filter((order) =>
    ['pending', 'processing', 'shipped'].includes(order.status),
  ).length;

  // Download invoice handler
  const handleDownloadInvoice = (orderId: string) => {
    window.open(`/api/invoice/${orderId}`, '_blank');
  };

  // View details handler
  const handleViewDetails = (order: Order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">
            Track your orders and view order history
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Account Menu
              </h2>
              <nav className="space-y-2">
                {navigationItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
                      item.active
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        item.active
                          ? 'bg-blue-100'
                          : 'bg-gray-100 group-hover:bg-gray-200'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{item.label}</div>
                      <div className="text-sm text-gray-500">
                        {item.description}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        item.active
                          ? 'text-blue-600'
                          : 'text-gray-400 group-hover:text-gray-600'
                      }`}
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Order Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {totalOrders}
                  </div>
                  <div className="text-sm text-gray-600">Total Orders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    {activeOrders}
                  </div>
                  <div className="text-sm text-gray-600">Active Orders</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    ${totalSpent.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">Total Spent</div>
                </div>
              </div>
            </div>

            {/* Orders List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900">
                  Order History
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  Last updated: {new Date().toLocaleDateString()}
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No orders yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start shopping to see your order history here
                  </p>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-all duration-200"
                    >
                      {/* Order Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(order.status)}
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                                order.status,
                              )}`}
                            >
                              {order.status.charAt(0).toUpperCase() +
                                order.status.slice(1)}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {order.orderNumber}
                            </h4>
                            <p className="text-sm text-gray-500">
                              Ordered on{' '}
                              {new Date(order.orderDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900">
                            ${order.totalAmount.toFixed(2)}
                          </div>
                          <p className="text-sm text-gray-500">
                            {order.items.length} item
                            {order.items.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-3 mb-4">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                              <Image
                                src={item.productImage}
                                alt={item.productName}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="font-medium text-gray-900 truncate">
                                {item.productName}
                              </h5>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                <span>Qty: {item.quantity}</span>
                                <span>Size: {item.size}</span>
                                {item.color && <span>Color: {item.color}</span>}
                                <span>${item.productPrice.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Order Details */}
                      <div className="grid sm:grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <MapPin className="w-4 h-4" />
                            <span className="font-medium">
                              Shipping Address
                            </span>
                          </div>
                          <p className="text-gray-700">
                            {order.shippingAddress}
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-gray-600 mb-1">
                            <CreditCard className="w-4 h-4" />
                            <span className="font-medium">Payment Method</span>
                          </div>
                          <p className="text-gray-700">{order.paymentMethod}</p>
                        </div>
                      </div>

                      {/* Tracking Info */}
                      {order.trackingNumber && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2 text-blue-700 mb-1">
                                <Truck className="w-4 h-4" />
                                <span className="font-medium">
                                  Tracking Number
                                </span>
                              </div>
                              <p className="text-blue-600 font-mono">
                                {order.trackingNumber}
                              </p>
                            </div>
                            {order.estimatedDelivery && (
                              <div className="text-right">
                                <div className="text-sm text-blue-600 mb-1">
                                  Estimated Delivery
                                </div>
                                <div className="text-blue-700 font-medium">
                                  {new Date(
                                    order.estimatedDelivery,
                                  ).toLocaleDateString()}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Order Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex gap-3">
                          <button
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            onClick={() => handleViewDetails(order)}
                          >
                            <Eye className="w-4 h-4" />
                            <span className="text-sm">View Details</span>
                          </button>
                          <button
                            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                            onClick={() =>
                              handleDownloadInvoice(order.orderNumber)
                            }
                          >
                            <Download className="w-4 h-4" />
                            <span className="text-sm">Download Invoice</span>
                          </button>
                        </div>
                        <div className="flex gap-2">
                          {order.status === 'delivered' && (
                            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                              <Star className="w-4 h-4" />
                              <span className="text-sm">Write Review</span>
                            </button>
                          )}
                          {['pending', 'processing'].includes(order.status) && (
                            <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                              <XCircle className="w-4 h-4" />
                              <span className="text-sm">Cancel Order</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal for order details */}
        {showModal && selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-xl shadow-lg max-w-lg w-full p-8 relative">
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                onClick={() => setShowModal(false)}
              >
                <span className="text-2xl">&times;</span>
              </button>
              <h2 className="text-2xl font-bold mb-4">Order Details</h2>
              <div className="mb-2">
                <b>Order Number:</b> {selectedOrder.orderNumber}
              </div>
              <div className="mb-2">
                <b>Date:</b>{' '}
                {new Date(selectedOrder.orderDate).toLocaleDateString()}
              </div>
              <div className="mb-2">
                <b>Status:</b> {selectedOrder.status}
              </div>
              <div className="mb-2">
                <b>Shipping Address:</b> {selectedOrder.shippingAddress}
              </div>
              <div className="mb-2">
                <b>Billing Address:</b> {selectedOrder.billingAddress}
              </div>
              <div className="mb-2">
                <b>Payment Method:</b> {selectedOrder.paymentMethod}
              </div>
              <div className="mb-2">
                <b>Items:</b>
              </div>
              <ul className="mb-2">
                {selectedOrder.items.map((item) => (
                  <li key={item.id} className="ml-4 list-disc">
                    {item.productName} - ${item.productPrice} x {item.quantity}{' '}
                    (Size: {item.size}
                    {item.color ? `, Color: ${item.color}` : ''})
                  </li>
                ))}
              </ul>
              <div className="mt-4 font-bold">
                Total: ${selectedOrder.totalAmount.toFixed(2)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
