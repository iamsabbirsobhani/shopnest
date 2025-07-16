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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-4 sm:mb-8">
          <h1 className="text-xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
            My Orders
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Track your orders and view order history
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3 sm:p-6 lg:sticky lg:top-8">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Account Menu</span>
                <span className="sm:hidden">Menu</span>
              </h2>
              <nav className="space-y-1 sm:space-y-2">
                {navigationItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className={`flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl transition-all duration-200 group ${
                      item.active
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <div
                      className={`p-1.5 sm:p-2 rounded-lg ${
                        item.active
                          ? 'bg-blue-100'
                          : 'bg-gray-100 group-hover:bg-gray-200'
                      }`}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate text-sm sm:text-base">
                        {item.label}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-500 truncate hidden sm:block">
                        {item.description}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0 transition-transform ${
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
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Order Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3 sm:p-6 mb-4 sm:mb-8">
              <div className="grid grid-cols-3 gap-2 sm:gap-6">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-gray-900 mb-1">
                    {totalOrders}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Total Orders
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-blue-600 mb-1">
                    {activeOrders}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Active Orders
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-green-600 mb-1">
                    ${totalSpent.toFixed(2)}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">
                    Total Spent
                  </div>
                </div>
              </div>
            </div>

            {/* Orders List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Order History
                </h3>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Last updated:</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-200 rounded-xl p-3 sm:p-6 hover:border-gray-300 transition-colors duration-200"
                  >
                    {/* Order Header */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        {getStatusIcon(order.status)}
                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                            {order.orderNumber}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {new Date(order.orderDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
                        <span
                          className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            order.status,
                          )}`}
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-gray-900">
                          ${order.totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                      {order.items.slice(0, 2).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                            <Image
                              src={item.productImage}
                              alt={item.productName}
                              fill
                              className="rounded-lg object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-medium text-gray-900 text-sm sm:text-base leading-tight mb-1">
                              {item.productName}
                            </h5>
                            <div className="space-y-1">
                              <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                                Qty: {item.quantity} • Size: {item.size}
                              </p>
                              <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                                Color: {item.color}
                              </p>
                              <p className="text-xs sm:text-sm font-medium text-gray-900">
                                ${item.productPrice.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 2 && (
                        <p className="text-xs sm:text-sm text-gray-600 text-center py-2">
                          +{order.items.length - 2} more items
                        </p>
                      )}
                    </div>

                    {/* Order Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900">Shipping</p>
                          <p className="text-gray-600 break-words">
                            {order.shippingAddress}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CreditCard className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="font-medium text-gray-900">Payment</p>
                          <p className="text-gray-600 break-words">
                            {order.paymentMethod}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Order Actions */}
                    <div className="flex flex-col gap-2 pt-3 sm:pt-4 border-t border-gray-100">
                      <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
                        <button
                          onClick={() => handleViewDetails(order)}
                          className="flex items-center justify-center gap-1 sm:gap-2 bg-blue-600 text-white px-2 sm:px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors text-xs sm:text-sm"
                        >
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">View Details</span>
                          <span className="sm:hidden">View</span>
                        </button>
                        <button
                          onClick={() => handleDownloadInvoice(order.id)}
                          className="flex items-center justify-center gap-1 sm:gap-2 bg-gray-100 text-gray-700 px-2 sm:px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors text-xs sm:text-sm"
                        >
                          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">
                            Download Invoice
                          </span>
                          <span className="sm:hidden">Invoice</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:flex sm:gap-3">
                        {order.status === 'delivered' && (
                          <button className="flex items-center justify-center gap-1 sm:gap-2 bg-green-100 text-green-700 px-2 sm:px-4 py-2 rounded-lg font-medium hover:bg-green-200 transition-colors text-xs sm:text-sm">
                            <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                            Write Review
                          </button>
                        )}
                        {['pending', 'processing'].includes(order.status) && (
                          <button className="flex items-center justify-center gap-1 sm:gap-2 bg-red-100 text-red-700 px-2 sm:px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition-colors text-xs sm:text-sm">
                            Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 truncate pr-4">
                  Order Details - {selectedOrder.orderNumber}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0"
                >
                  <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-4 sm:space-y-6">
                {/* Order Status */}
                <div className="flex items-center gap-2 sm:gap-3">
                  {getStatusIcon(selectedOrder.status)}
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                      {selectedOrder.status.charAt(0).toUpperCase() +
                        selectedOrder.status.slice(1)}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Order placed on{' '}
                      {new Date(selectedOrder.orderDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                    Items
                  </h4>
                  <div className="space-y-2 sm:space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                          <Image
                            src={item.productImage}
                            alt={item.productName}
                            fill
                            className="rounded-lg object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-gray-900 text-sm sm:text-base">
                            {item.productName}
                          </h5>
                          <p className="text-xs sm:text-sm text-gray-600">
                            Quantity: {item.quantity} • Size: {item.size} •
                            Color: {item.color}
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-gray-900">
                            ${item.productPrice.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping & Payment */}
                <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                      Shipping Address
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 break-words">
                      {selectedOrder.shippingAddress}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                      Payment Method
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 break-words">
                      {selectedOrder.paymentMethod}
                    </p>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t border-gray-200 pt-3 sm:pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-base sm:text-lg font-semibold text-gray-900">
                      Total
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-gray-900">
                      ${selectedOrder.totalAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
