import Link from 'next/link';
import Image from 'next/image';
import { Users, Baby, Home, Sparkles } from 'lucide-react';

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
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Shop by Category
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Explore Our Collection
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover amazing products across all categories, carefully curated
              for your lifestyle
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                category.featured ? 'md:col-span-2' : ''
              }`}
            >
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
                    <p className="text-lg md:text-xl opacity-90 max-w-md mx-auto">
                      {category.description}
                    </p>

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

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white">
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
  );
}
