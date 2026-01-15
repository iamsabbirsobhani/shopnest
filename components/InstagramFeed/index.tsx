'use client';

import Image from 'next/image';
import { Heart, MessageCircle, Share2, Instagram, Sparkles, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

const instagramPosts = [
  {
    id: 1,
    username: '@fashionista_style',
    image: '/insta/1.jpg',
    likes: '2.4k',
    comments: '89',
    caption: 'Loving this summer collection! 🌞 #fashion #summer #style',
    isLiked: false,
  },
  {
    id: 2,
    username: '@trendy_outfits',
    image: '/insta/6.png',
    likes: '1.8k',
    comments: '156',
    caption: 'Perfect for any occasion ✨ #outfit #fashion #trendy',
    isLiked: false,
  },
  {
    id: 3,
    username: '@style_blogger',
    image: '/insta/3.jpg',
    likes: '3.2k',
    comments: '234',
    caption: 'New arrivals are here! 🛍️ #newcollection #fashion #shopping',
    isLiked: false,
  },
  {
    id: 4,
    username: '@fashion_forward',
    image: '/insta/4.jpg',
    likes: '1.5k',
    comments: '67',
    caption: 'Casual chic vibes 💫 #casual #chic #fashion',
    isLiked: false,
  },
  {
    id: 5,
    username: '@style_inspiration',
    image: '/insta/2.jpg',
    likes: '2.1k',
    comments: '123',
    caption: 'Weekend outfit goals 🎯 #weekend #outfit #goals',
    isLiked: false,
  },
  {
    id: 6,
    username: '@fashion_trends',
    image: '/insta/5.jpg',
    likes: '2.9k',
    comments: '198',
    caption: 'Elevate your style game 🔥 #style #fashion #trends',
    isLiked: false,
  },
];

export default function InstagramFeed() {
  const [posts, setPosts] = useState(instagramPosts);
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked
                ? String(parseInt(post.likes) - 1)
                : String(parseInt(post.likes) + 1),
            }
          : post,
      ),
    );
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-white">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200/30 to-pink-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-200/30 to-rose-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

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
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 text-white px-4 sm:px-5 py-2 rounded-full text-sm font-semibold mb-5 shadow-lg"
          >
            <Instagram className="w-4 h-4" />
            <span className="font-bold">ShopNest</span>
            <span className="hidden sm:inline">Community</span>
          </motion.div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-4 leading-tight">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
              #ShopNestStyle
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
            Get inspired by our community and discover the latest fashion trends.
            Share your style with{' '}
            <span className="font-bold text-purple-600">ShopNest</span>!
          </p>
        </motion.div>

        {/* Instagram Feed Grid - Masonry Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
              onMouseEnter={() => setHoveredPost(post.id)}
              onMouseLeave={() => setHoveredPost(null)}
            >
              <div className="relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100">
                {/* Post Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt="Instagram post"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Overlay on Hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 transition-opacity duration-300 ${
                      hoveredPost === post.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Hover Actions */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center gap-4 transition-opacity duration-300 ${
                      hoveredPost === post.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full font-semibold transition-colors ${
                        post.isLiked
                          ? 'text-red-500'
                          : 'text-gray-700 hover:text-red-500'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          post.isLiked ? 'fill-current' : ''
                        }`}
                      />
                      <span>{post.likes}</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full font-semibold text-gray-700 hover:text-blue-500 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>{post.comments}</span>
                    </motion.button>
                  </div>

                  {/* Badge - Top Right */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
                      <Instagram className="w-4 h-4 text-purple-600" />
                      <span className="text-xs font-bold text-gray-900">ShopNest</span>
                    </div>
                  </div>
                </div>

                {/* Post Info - Bottom */}
                <div className="p-4 sm:p-5">
                  {/* User Info */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">
                        {post.username.charAt(1).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">
                        {post.username}
                      </p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Share2 className="w-4 h-4 text-gray-600" />
                    </motion.button>
                  </div>

                  {/* Caption */}
                  <p className="text-sm text-gray-700 leading-relaxed line-clamp-2">
                    <span className="font-semibold text-gray-900">
                      {post.username}
                    </span>{' '}
                    {post.caption}
                  </p>

                  {/* Engagement Stats - Mobile */}
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100 sm:hidden">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 transition-colors ${
                        post.isLiked
                          ? 'text-red-500'
                          : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          post.isLiked ? 'fill-current' : ''
                        }`}
                      />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-700 hover:via-pink-700 hover:to-rose-700 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            <span>Follow @ShopNest</span>
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="mt-4 text-sm sm:text-base text-gray-500">
            Join{' '}
            <span className="font-semibold text-purple-600">#ShopNestStyle</span>{' '}
            and share your looks!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
