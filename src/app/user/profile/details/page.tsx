import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';
import {
  User,
  Heart,
  ShoppingBag,
  Mail,
  MapPin,
  Phone,
  Edit3,
  Shield,
  Settings,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default async function UserProfile() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  const navigationItems = [
    {
      icon: <User className="w-5 h-5" />,
      label: 'Profile',
      href: '/user/profile/details',
      active: true,
      description: 'Account information and settings',
    },
    {
      icon: <Heart className="w-5 h-5" />,
      label: 'Wishlists',
      href: '/user/profile/wishlists',
      description: 'Your saved items and favorites',
    },
    {
      icon: <ShoppingBag className="w-5 h-5" />,
      label: 'Orders',
      href: '/user/profile/orders',
      description: 'Order history and tracking',
    },
  ];

  const profileSections = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email Address',
      value: data?.user?.email || 'Not provided',
      editHref: '/user/profile/details',
      editable: false,
      status: 'verified',
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Contact Number',
      value: 'Add your contact number',
      editHref: '/user/profile/edit/contact-number',
      editable: true,
      status: 'missing',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Billing Address',
      value: 'Add your billing address',
      editHref: '/user/profile/edit/billing-address',
      editable: true,
      status: 'missing',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Shipping Address',
      value: 'Add your shipping address',
      editHref: '/user/profile/edit/shipping-address',
      editable: true,
      status: 'missing',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Account</h1>
          <p className="text-gray-600">
            Manage your profile, orders, and preferences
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
            {/* Profile Overview Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    Welcome back!
                  </h2>
                  <p className="text-gray-600">
                    Complete your profile to get the best shopping experience
                  </p>
                </div>
                <div className="ml-auto">
                  <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    <Shield className="w-4 h-4" />
                    Account Verified
                  </div>
                </div>
              </div>

              {/* Profile Completion Progress */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Profile Completion
                  </span>
                  <span className="text-sm text-gray-500">25%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full"
                    style={{ width: '25%' }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Add your contact details and addresses to complete your
                  profile
                </p>
              </div>
            </div>

            {/* Profile Information */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Account Information
              </h3>

              <div className="grid gap-6">
                {profileSections.map((section, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-6 hover:border-gray-300 transition-colors duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-lg ${
                            section.status === 'verified'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {section.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {section.title}
                          </h4>
                          <p
                            className={`text-sm ${
                              section.status === 'missing'
                                ? 'text-gray-500 italic'
                                : 'text-gray-700'
                            }`}
                          >
                            {section.value}
                          </p>
                          {section.status === 'verified' && (
                            <div className="flex items-center gap-1 mt-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-xs text-green-600 font-medium">
                                Verified
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {section.editable && (
                        <Link
                          href={section.editHref}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                        >
                          <Edit3 className="w-4 h-4" />
                          <span className="text-sm font-medium">Edit</span>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h4>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Link
                    href="/user/profile/wishlists"
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <Heart className="w-5 h-5 text-red-500" />
                    <div>
                      <div className="font-medium text-gray-900">
                        View Wishlists
                      </div>
                      <div className="text-sm text-gray-500">
                        Check your saved items
                      </div>
                    </div>
                  </Link>
                  <Link
                    href="/user/profile/orders"
                    className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <ShoppingBag className="w-5 h-5 text-blue-500" />
                    <div>
                      <div className="font-medium text-gray-900">
                        Order History
                      </div>
                      <div className="text-sm text-gray-500">
                        Track your purchases
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
