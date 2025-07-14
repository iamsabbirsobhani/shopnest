'use client';

import Image from 'next/image';
import { Heart, MessageCircle, Share2, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';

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
  const [scrollPosition, setScrollPosition] = useState(0);

  // Auto-scroll effect
  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => {
        const newPosition = prev + 1;
        const maxScroll = (posts.length - 3) * 320; // 3 posts visible at a time
        return newPosition > maxScroll ? 0 : newPosition;
      });
    }, 50); // Speed of scroll

    return () => clearInterval(interval);
  }, [posts.length]);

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
    <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Instagram className="w-4 h-4" />
            Follow Us on Instagram
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            #BuyMoreStyle
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get inspired by our community and discover the latest fashion trends
          </p>
        </div>

        {/* Instagram Feed */}
        <div className="relative">
          {/* Auto-scrolling container */}
          <div
            className="flex gap-6 transition-transform duration-1000 ease-linear"
            style={{ transform: `translateX(-${scrollPosition}px)` }}
          >
            {[...posts, ...posts].map((post, index) => (
              <div
                key={`${post.id}-${index}`}
                className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Post Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {post.username.charAt(1).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {post.username}
                      </p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                </div>

                {/* Post Image */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={post.image}
                    alt="Instagram post"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Post Actions */}
                <div className="p-4">
                  <div className="flex items-center gap-4 mb-3">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-1 transition-colors duration-200 ${
                        post.isLiked
                          ? 'text-red-500'
                          : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart
                        className={`w-6 h-6 ${
                          post.isLiked ? 'fill-current' : ''
                        }`}
                      />
                      <span className="text-sm font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                      <MessageCircle className="w-6 h-6" />
                      <span className="text-sm font-medium">
                        {post.comments}
                      </span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-green-500 transition-colors duration-200 ml-auto">
                      <Share2 className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Caption */}
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <span className="font-semibold text-gray-900">
                      {post.username}
                    </span>{' '}
                    {post.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Gradient Overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-purple-50 to-transparent pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-pink-50 to-transparent pointer-events-none"></div>
        </div>

        {/* Follow Button */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Instagram className="w-5 h-5" />
            Follow @BuyMore
          </a>
        </div>
      </div>
    </section>
  );
}
