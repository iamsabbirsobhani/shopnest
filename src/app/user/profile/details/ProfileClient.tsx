'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  LogOut,
  Info,
} from 'lucide-react';

interface DemoUser {
  email: string;
  name: string;
  isDemo: boolean;
  loginTime: string;
  avatar: string;
}

export default function ProfileClient() {
  const router = useRouter();
  const [demoUser, setDemoUser] = useState<DemoUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    // Check for URL parameters (when redirected from login)
    const urlParams = new URLSearchParams(window.location.search);
    const loginSuccess = urlParams.get('login');
    const signupSuccess = urlParams.get('signup');
    const userParam = urlParams.get('user');

    if ((loginSuccess || signupSuccess) && userParam) {
      try {
        const userData = JSON.parse(decodeURIComponent(userParam));
        localStorage.setItem('demoUser', JSON.stringify(userData));
        setDemoUser(userData);

        // Dispatch custom event to notify other components
        window.dispatchEvent(new Event('userAuthChange'));

        // Clean up URL parameters
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname,
        );
      } catch (error) {
        console.error(
          'ProfileClient: Error parsing user data from URL:',
          error,
        );
      }
    } else {
      // Get demo user data from localStorage
      const userData = localStorage.getItem('demoUser');
      if (userData) {
        setDemoUser(JSON.parse(userData));
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('demoUser');

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('userAuthChange'));

    window.location.href = '/';
  };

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
      label: 'Favorites',
      href: '/favorites',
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
      value: demoUser?.email || 'Not provided',
      editHref: '/user/profile/details',
      editable: false,
      status: 'verified' as const,
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Contact Number',
      value: 'Add your contact number',
      editHref: '/user/profile/edit/contact-number',
      editable: true,
      status: 'missing' as const,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Billing Address',
      value: 'Add your billing address',
      editHref: '/user/profile/edit/billing-address',
      editable: true,
      status: 'missing' as const,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Shipping Address',
      value: 'Add your shipping address',
      editHref: '/user/profile/edit/shipping-address',
      editable: true,
      status: 'missing' as const,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-4 sm:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!demoUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-4 sm:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Not Logged In
            </h1>
            <p className="text-gray-600 mb-6">
              Please log in to view your profile
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <User className="w-5 h-5" />
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Demo Notice */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold">🚀 Demo User Profile</h2>
          </div>
          <p className="text-blue-100 text-sm leading-relaxed">
            You are logged in as a <strong>demo user</strong>. This shows the
            profile interface design. In the full application, this would
            display real user data with proper authentication and security.
          </p>
        </div>

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            My Account
          </h1>
          <p className="text-gray-600">
            Manage your profile, orders, and preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 sm:gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:sticky lg:top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Account Menu
              </h2>
              <nav className="space-y-2">
                {navigationItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={(e) => {
                      // Store return URL when navigating to favorites from profile
                      if (item.href === '/favorites') {
                        e.preventDefault();
                        sessionStorage.setItem(
                          'favoritesReturnUrl',
                          '/user/profile/details',
                        );
                        router.push('/favorites');
                      }
                    }}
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
                    <div className="flex-1 min-w-0">
                      <div className="font-medium truncate">{item.label}</div>
                      <div className="text-sm text-gray-500 truncate">
                        {item.description}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 flex-shrink-0 transition-transform ${
                        item.active
                          ? 'text-blue-600'
                          : 'text-gray-400 group-hover:text-gray-600'
                      }`}
                    />
                  </Link>
                ))}
              </nav>

              {/* Logout Button */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 group"
                >
                  <div className="p-2 rounded-lg bg-red-100 group-hover:bg-red-200">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">Logout</div>
                    <div className="text-sm text-red-500 truncate">
                      Sign out of demo
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            {/* Profile Overview Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  {!avatarError &&
                  demoUser.avatar &&
                  demoUser.avatar.trim() !== '' ? (
                    <img
                      src={demoUser.avatar}
                      alt={demoUser.name}
                      className="w-full h-full rounded-full object-cover"
                      onError={() => setAvatarError(true)}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-lg sm:text-xl">
                      {demoUser.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">
                    Welcome back, {demoUser.name}!
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Complete your profile to get the best shopping experience
                  </p>
                  <p className="text-sm text-blue-600 mt-2">
                    Logged in since:{' '}
                    {new Date(demoUser.loginTime).toLocaleDateString()}
                  </p>
                </div>
                <div className="sm:ml-auto">
                  <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    <Shield className="w-4 h-4" />
                    <span className="hidden sm:inline">Demo Account</span>
                    <span className="sm:hidden">Demo</span>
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
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6 lg:p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Account Information
              </h3>

              <div className="grid gap-4 sm:gap-6">
                {profileSections.map((section, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-4 sm:p-6 hover:border-gray-300 transition-colors duration-200"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div
                          className={`p-3 rounded-lg flex-shrink-0 ${
                            section.status === 'verified'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {section.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {section.title}
                          </h4>
                          <p className="text-gray-600 break-words">
                            {section.value}
                          </p>
                          {section.status === 'verified' && (
                            <div className="flex items-center gap-1 mt-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-green-600">
                                Verified
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      {section.editable && (
                        <Link
                          href={section.editHref}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium flex-shrink-0"
                        >
                          <Edit3 className="w-4 h-4" />
                          <span className="text-sm">Edit</span>
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
