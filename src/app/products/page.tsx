import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  Baby,
  Home,
  Sparkles,
  TrendingUp,
  Star,
  Clock,
  Truck,
  Shield,
  Zap,
  ShoppingBag,
} from 'lucide-react';

const categories = [
  {
    id: 'women',
    name: 'Women',
    description: 'Elegant fashion for every occasion',
    image: '/hero/1.png',
    href: '/products/women',
    color: 'from-pink-500 to-rose-600',
    icon: Users,
    featured: true,
    stats: '2.5k+ Products',
    badge: 'Trending',
  },
  {
    id: 'men',
    name: 'Men',
    description: 'Sophisticated style for modern men',
    image: '/hero/2.png',
    href: '/products/men',
    color: 'from-blue-500 to-indigo-600',
    icon: Users,
    featured: true,
    stats: '1.8k+ Products',
    badge: 'Popular',
  },
  {
    id: 'kids',
    name: 'Kids',
    description: 'Adorable clothing for little ones',
    image: '/home/kids.png',
    href: '/',
    color: 'from-purple-500 to-violet-600',
    icon: Baby,
    featured: false,
    stats: '800+ Products',
    badge: 'New',
  },
  {
    id: 'home',
    name: 'Home',
    description: 'Beautiful home decor and essentials',
    image: '/hero/home.png',
    href: '/',
    color: 'from-orange-500 to-amber-600',
    icon: Home,
    featured: false,
    stats: '1.2k+ Products',
    badge: 'Featured',
  },
];

const quickStats = [
  {
    icon: ShoppingBag,
    label: 'Products',
    value: '6.3k+',
    color: 'text-blue-600',
  },
  {
    icon: Users,
    label: 'Happy Customers',
    value: '50k+',
    color: 'text-green-600',
  },
  {
    icon: Star,
    label: 'Average Rating',
    value: '4.8★',
    color: 'text-yellow-600',
  },
  {
    icon: Truck,
    label: 'Free Shipping',
    value: '24/7',
    color: 'text-purple-600',
  },
];

const seasonalHighlights = [
  {
    title: 'Summer Collection',
    subtitle: 'Light & Breathable',
    image: '/featureProducts/summer.png',
    href: '/products/women',
    gradient: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'New Arrivals',
    subtitle: 'Fresh Styles Daily',
    image: '/featureProducts/tshirt.png',
    href: '/products/men',
    gradient: 'from-blue-400 to-indigo-500',
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 pt-20 sm:pt-24 lg:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Shop by Category
            </div>
            <div className="mb-6">
              <Link
                href="/all-products"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                View All Products
              </Link>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Explore Our Collection
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Discover amazing products across all categories, carefully curated
              for your lifestyle
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {quickStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gray-50 ${stat.color}`}>
                      <stat.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Seasonal Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {seasonalHighlights.map((highlight, index) => (
            <Link
              key={index}
              href={highlight.href}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={highlight.image}
                  alt={highlight.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${highlight.gradient} opacity-75 group-hover:opacity-85 transition-opacity duration-300`}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-lg opacity-90 mb-4">
                      {highlight.subtitle}
                    </p>
                    <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full font-medium group-hover:bg-white group-hover:text-gray-900 transition-all duration-300">
                      Shop Now
                      <Zap className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600">
            Find exactly what you&apos;re looking for
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                category.featured ? 'md:col-span-2' : ''
              }`}
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                  <TrendingUp className="w-3 h-3" />
                  {category.badge}
                </span>
              </div>

              {/* Background Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <category.icon className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300">
                      {category.name}
                    </h2>
                    <p className="text-lg md:text-xl opacity-90 max-w-md mx-auto mb-4">
                      {category.description}
                    </p>

                    {/* Stats */}
                    <div className="text-sm opacity-75 mb-6">
                      {category.stats}
                    </div>

                    {/* Shop Now Button */}
                    <div className="mt-6">
                      <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold group-hover:bg-white group-hover:text-gray-900 transition-all duration-300">
                        Shop Now
                        <svg
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Secure Shopping
            </h3>
            <p className="text-gray-600">
              100% secure payment processing with SSL encryption
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Free shipping on orders over $50 with 2-3 day delivery
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Easy Returns
            </h3>
            <p className="text-gray-600">
              30-day return policy with hassle-free exchanges
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full translate-x-12 translate-y-12"></div>
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">
                  Can&apos;t Find What You&apos;re Looking For?
                </h3>
              </div>
              <p className="text-lg mb-6 opacity-90">
                Explore our full collection or get in touch with our customer
                service team
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/products/women"
                  className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Shop Women
                </Link>
                <Link
                  href="/products/men"
                  className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  Shop Men
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
