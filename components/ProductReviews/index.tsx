'use client';

import { useState, useEffect } from 'react';
import { Star, MessageCircle, User, ChevronDown } from 'lucide-react';
import ReviewCard from './ReviewCard';

interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
  notHelpful: number;
  verified: boolean;
  size?: string;
  color?: string;
}

interface ProductReviewsProps {
  productId: string;
  productName: string;
}

// Static demo reviews
const DEMO_REVIEWS: Review[] = [
  {
    id: '1',
    userName: 'Sarah Johnson',
    userAvatar:
      'https://ui-avatars.com/api/?name=Sarah+Johnson&background=6366f1&color=fff&size=150',
    rating: 5,
    title: 'Absolutely love this! Perfect fit and quality',
    comment:
      "I was hesitant to order online, but this exceeded my expectations. The fabric is soft, the fit is perfect, and the quality is outstanding. I've already ordered another one in a different color. Highly recommend!",
    date: '2024-01-15',
    helpful: 24,
    notHelpful: 2,
    verified: true,
    size: 'M',
    color: 'Navy',
  },
  {
    id: '2',
    userName: 'Mike Chen',
    userAvatar:
      'https://ui-avatars.com/api/?name=Mike+Chen&background=059669&color=fff&size=150',
    rating: 4,
    title: 'Great quality, runs a bit small',
    comment:
      'The quality is excellent and the material feels premium. However, I would recommend sizing up as it runs a bit small. The color is exactly as shown in the pictures.',
    date: '2024-01-12',
    helpful: 18,
    notHelpful: 1,
    verified: true,
    size: 'L',
    color: 'Black',
  },
  {
    id: '3',
    userName: 'Emily Rodriguez',
    userAvatar:
      'https://ui-avatars.com/api/?name=Emily+Rodriguez&background=dc2626&color=fff&size=150',
    rating: 5,
    title: 'Perfect for everyday wear',
    comment:
      "This has become my go-to item. It's comfortable, stylish, and versatile. I can dress it up or down. The fabric holds up well after multiple washes.",
    date: '2024-01-10',
    helpful: 31,
    notHelpful: 0,
    verified: true,
    size: 'S',
    color: 'White',
  },
  {
    id: '4',
    userName: 'David Thompson',
    userAvatar:
      'https://ui-avatars.com/api/?name=David+Thompson&background=7c3aed&color=fff&size=150',
    rating: 3,
    title: 'Good but not great',
    comment:
      "The product is decent for the price. The fit is okay but could be better. The material is comfortable though. I'd give it 3.5 stars if possible.",
    date: '2024-01-08',
    helpful: 12,
    notHelpful: 5,
    verified: true,
    size: 'XL',
    color: 'Gray',
  },
  {
    id: '5',
    userName: 'Lisa Wang',
    userAvatar:
      'https://ui-avatars.com/api/?name=Lisa+Wang&background=ea580c&color=fff&size=150',
    rating: 5,
    title: 'Exceeded my expectations!',
    comment:
      "I'm so impressed with this purchase. The quality is amazing, the fit is perfect, and it looks even better in person. Will definitely buy more from this brand.",
    date: '2024-01-05',
    helpful: 28,
    notHelpful: 1,
    verified: true,
    size: 'M',
    color: 'Red',
  },
  {
    id: '6',
    userName: 'Alex Martinez',
    userAvatar:
      'https://ui-avatars.com/api/?name=Alex+Martinez&background=0891b2&color=fff&size=150',
    rating: 4,
    title: 'Solid purchase',
    comment:
      'Good quality product. The sizing is accurate and the material feels nice. Would recommend to others looking for this type of item.',
    date: '2024-01-03',
    helpful: 15,
    notHelpful: 2,
    verified: true,
    size: 'L',
    color: 'Blue',
  },
  {
    id: '7',
    userName: 'Jennifer Lee',
    userAvatar:
      'https://ui-avatars.com/api/?name=Jennifer+Lee&background=16a34a&color=fff&size=150',
    rating: 5,
    title: 'Love the design and comfort',
    comment:
      "This is exactly what I was looking for! The design is modern and the comfort level is amazing. I've received many compliments when wearing it.",
    date: '2024-01-01',
    helpful: 22,
    notHelpful: 0,
    verified: true,
    size: 'S',
    color: 'Green',
  },
  {
    id: '8',
    userName: 'Robert Wilson',
    userAvatar:
      'https://ui-avatars.com/api/?name=Robert+Wilson&background=6b7280&color=fff&size=150',
    rating: 2,
    title: 'Disappointed with the quality',
    comment:
      'The product arrived with some issues. The stitching was loose and the material felt cheap. Not worth the price in my opinion.',
    date: '2023-12-28',
    helpful: 8,
    notHelpful: 12,
    verified: true,
    size: 'M',
    color: 'Black',
  },
];

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{
    email?: string;
    name?: string;
    avatar?: string;
  } | null>(null);
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    size: '',
    color: '',
  });
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'rating'>(
    'recent',
  );
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [visibleReviewsCount, setVisibleReviewsCount] = useState(5);

  useEffect(() => {
    // Check if user is logged in
    const checkUserLogin = () => {
      const demoUser = localStorage.getItem('demoUser');
      if (demoUser) {
        try {
          const userData = JSON.parse(demoUser);
          setIsLoggedIn(true);
          setUser(userData);
        } catch {
          setIsLoggedIn(false);
          setUser(null);
        }
      } else {
        setIsLoggedIn(false);
        setUser(null);
      }
    };

    checkUserLogin();

    // Check if user just returned from login (for auto-opening review form)
    const returnToUrl = localStorage.getItem('returnToAfterLogin');
    if (returnToUrl && returnToUrl === window.location.href) {
      // User just returned from login, show success message and open review form
      showToast('Welcome back! You can now write your review.', 'success');
      setShowReviewForm(true);
      localStorage.removeItem('returnToAfterLogin');
    }

    // Load demo reviews (randomly select 5-8 reviews)
    const loadDemoReviews = () => {
      const shuffled = [...DEMO_REVIEWS].sort(() => 0.5 - Math.random());
      const count = Math.floor(Math.random() * 4) + 5; // 5-8 reviews
      setReviews(shuffled.slice(0, count));
    };

    // Load user reviews from localStorage
    const loadUserReviews = () => {
      const storedReviews = localStorage.getItem(`productReviews_${productId}`);
      if (storedReviews) {
        try {
          const parsedReviews = JSON.parse(storedReviews);
          setUserReviews(parsedReviews);
        } catch {
          setUserReviews([]);
        }
      }
    };

    loadDemoReviews();
    loadUserReviews();

    // Listen for login/logout events
    window.addEventListener('userAuthChange', checkUserLogin);
    return () => window.removeEventListener('userAuthChange', checkUserLogin);
  }, [productId]);

  const allReviews = [...userReviews, ...reviews];

  const handleLoginRedirect = () => {
    // Store the current page URL in localStorage for redirect after login
    const currentUrl = window.location.href;
    localStorage.setItem('returnToAfterLogin', currentUrl);

    // Redirect to login page
    window.location.href = '/login';
  };

  const handleSubmitReview = () => {
    if (!isLoggedIn) {
      setShowReviewForm(false);
      return;
    }

    const review: Review = {
      id: `user_${Date.now()}`,
      userName: user?.name || 'Demo User',
      userAvatar:
        user?.avatar ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user?.name || 'Demo User',
        )}&background=6366f1&color=fff&size=150`,
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
      notHelpful: 0,
      verified: true,
      size: newReview.size,
      color: newReview.color,
    };

    const updatedUserReviews = [review, ...userReviews];
    setUserReviews(updatedUserReviews);
    localStorage.setItem(
      `productReviews_${productId}`,
      JSON.stringify(updatedUserReviews),
    );

    // Reset form
    setNewReview({
      rating: 5,
      title: '',
      comment: '',
      size: '',
      color: '',
    });
    setShowReviewForm(false);

    showToast('Review submitted successfully!', 'success');
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-4 py-2 rounded-lg text-white font-medium shadow-lg transform translate-x-full transition-transform duration-300 ${
      type === 'success' ? 'bg-green-500' : 'bg-red-500'
    }`;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
      toast.style.transform = 'translateX(full)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  };

  const getAverageRating = () => {
    if (allReviews.length === 0) return '0';
    const total = allReviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / allReviews.length).toFixed(1);
  };

  const getRatingCount = (rating: number) => {
    return allReviews.filter((review) => review.rating === rating).length;
  };

  const filteredReviews = allReviews.filter((review) =>
    filterRating ? review.rating === filterRating : true,
  );

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case 'helpful':
        return b.helpful - a.helpful;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const visibleReviews = sortedReviews.slice(0, visibleReviewsCount);
  const hasMoreReviews = visibleReviewsCount < sortedReviews.length;

  const handleLoadMore = () => {
    setVisibleReviewsCount((prev) => prev + 5);
  };

  const handleResetPagination = () => {
    setVisibleReviewsCount(5);
  };

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleReviewsCount(5);
  }, [sortBy, filterRating]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Customer Reviews
            </h2>
            <p className="text-gray-600">{allReviews.length} reviews</p>
          </div>
        </div>

        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          {!isLoggedIn ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Login Required
              </h3>
              <p className="text-gray-600 mb-4">
                Please log in to write a review
              </p>
              <p className="text-sm text-blue-600 mb-4">
                💡 You&apos;ll be redirected back to this page after login
              </p>
              <button
                onClick={handleLoginRedirect}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Go to Login
              </button>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Write Your Review
              </h3>

              {/* Rating */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() =>
                        setNewReview((prev) => ({ ...prev, rating: star }))
                      }
                      className="text-2xl hover:scale-110 transition-transform"
                    >
                      {star <= newReview.rating ? '⭐' : '☆'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={(e) =>
                    setNewReview((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Summarize your experience"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Comment */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Review
                </label>
                <textarea
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  placeholder="Share your experience with this product"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Size and Color */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Size (Optional)
                  </label>
                  <input
                    type="text"
                    value={newReview.size}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        size: e.target.value,
                      }))
                    }
                    placeholder="e.g., M, L, XL"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color (Optional)
                  </label>
                  <input
                    type="text"
                    value={newReview.color}
                    onChange={(e) =>
                      setNewReview((prev) => ({
                        ...prev,
                        color: e.target.value,
                      }))
                    }
                    placeholder="e.g., Blue, Red"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <button
                  onClick={handleSubmitReview}
                  disabled={!newReview.title || !newReview.comment}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Submit Review
                </button>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Rating Summary */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">
                {getAverageRating()}
              </div>
              <div className="flex items-center justify-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(parseFloat(getAverageRating()))
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-gray-600">out of 5</div>
            </div>
            <div className="flex-1">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-600 w-8">{rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{
                        width: `${
                          (getRatingCount(rating) / allReviews.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8">
                    {getRatingCount(rating)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'recent' | 'helpful' | 'rating')
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by rating
            </label>
            <select
              value={filterRating || ''}
              onChange={(e) =>
                setFilterRating(
                  e.target.value ? parseInt(e.target.value) : null,
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All ratings</option>
              <option value="5">5 stars</option>
              <option value="4">4 stars</option>
              <option value="3">3 stars</option>
              <option value="2">2 stars</option>
              <option value="1">1 star</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {visibleReviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>

      {/* Load More Button */}
      {hasMoreReviews && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="inline-flex items-center gap-2 bg-white border-2 border-green-600 text-green-600 px-8 py-3 rounded-xl font-medium hover:bg-green-600 hover:text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
          >
            <span>Load More Reviews</span>
            <ChevronDown className="w-5 h-5" />
          </button>
          <p className="text-sm text-gray-500 mt-2">
            Showing {visibleReviews.length} of {sortedReviews.length} reviews
          </p>
        </div>
      )}

      {/* Show All Reviews Button (when some reviews are hidden) */}
      {visibleReviewsCount > 5 && !hasMoreReviews && (
        <div className="text-center pt-6">
          <button
            onClick={handleResetPagination}
            className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Show First 5 Reviews
          </button>
        </div>
      )}

      {/* No Reviews */}
      {sortedReviews.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No reviews yet
          </h3>
          <p className="text-gray-600">Be the first to review this product!</p>
        </div>
      )}
    </div>
  );
}
