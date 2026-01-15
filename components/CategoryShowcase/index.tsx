'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShoppingBag, TrendingUp, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 'women',
    name: 'Women',
    description: 'Elegant fashion for every occasion',
    image: '/hero/1.png',
    count: '500+ Items',
    gradient: 'from-pink-500 via-rose-500 to-red-500',
    icon: ShoppingBag,
    stats: 'New Arrivals',
  },
  {
    id: 'men',
    name: 'Men',
    description: 'Sophisticated style for the modern man',
    image: '/hero/2.png',
    count: '300+ Items',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    icon: TrendingUp,
    stats: 'Best Sellers',
  },
  {
    id: 'kids',
    name: 'Kids',
    description: "Comfortable and stylish children's wear",
    image: '/home/kids.png',
    count: '200+ Items',
    gradient: 'from-green-500 via-emerald-500 to-teal-500',
    icon: Zap,
    stats: 'Trending',
  },
  {
    id: 'home',
    name: 'Home',
    description: 'Beautiful home decor and essentials',
    image: '/hero/home.png',
    count: '150+ Items',
    gradient: 'from-purple-500 via-violet-500 to-fuchsia-500',
    icon: Sparkles,
    stats: 'Featured',
  },
];

export default function CategoryShowcase() {
  return (
    <section className="relative pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24 overflow-hidden bg-white">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Brand Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, type: 'spring' }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 sm:px-5 py-2 rounded-full text-sm font-semibold mb-5 shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-bold">ShopNest</span>
            <span className="hidden sm:inline">Collections</span>
          </motion.div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
              Discover Your Style
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our curated collections designed for every lifestyle and occasion
          </p>
        </motion.div>

        {/* Categories Grid - Equal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <Link href={`/products/${category.id}`}>
                  <div className="relative h-[320px] sm:h-[380px] lg:h-[400px] rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100">
                    {/* Image */}
                    <div className="absolute inset-0">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      {/* Gradient Overlay */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-75 group-hover:opacity-85 transition-opacity duration-300`}
                      />
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-between">
                      {/* Top Badge */}
                      <div>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                        >
                          <Icon className="w-3 h-3" />
                          {category.stats}
                        </motion.div>
                      </div>

                      {/* Bottom Content */}
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                          {category.name}
                        </h3>
                        <p className="text-sm sm:text-base text-white/90 mb-4">
                          {category.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg sm:text-xl font-bold text-white">
                            {category.count}
                          </span>
                          <motion.div
                            whileHover={{ x: 5 }}
                            className="flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-md border border-white/30 rounded-full group-hover:bg-white/30 transition-all"
                          >
                            <ArrowRight className="w-5 h-5 text-white" />
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    {/* Hover Border Glow */}
                    <div
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16"
        >
          <Link href="/all-products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white font-bold text-base sm:text-lg rounded-full shadow-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore All Collections
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
