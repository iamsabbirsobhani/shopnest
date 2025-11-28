'use client';

import { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, Flag, Calendar } from 'lucide-react';

interface ReviewCardProps {
  review: {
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
  };
}

export default function ReviewCard({ review }: ReviewCardProps) {
  const [imageError, setImageError] = useState(false);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleHelpful = (isHelpful: boolean) => {
    // In real implementation, this would update the database
    // For demo, we'll just show a toast
    const message = isHelpful
      ? 'Thank you for your feedback!'
      : 'Thank you for your feedback!';
    showToast(message, 'success');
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

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="relative w-12 h-12 rounded-full flex-shrink-0 bg-gray-100 flex items-center justify-center overflow-hidden">
          {!imageError && review.userAvatar ? (
            <img
              src={review.userAvatar}
              alt={review.userName}
              className="w-full h-full rounded-full object-cover"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
              {review.userName.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-gray-900">{review.userName}</h4>
            {review.verified && (
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                ✓ Verified
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= review.rating
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(review.date)}
            </span>
          </div>

          <h5 className="font-medium text-gray-900 mb-2 text-lg">
            {review.title}
          </h5>
          <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

          {/* Purchase Details */}
          {(review.size || review.color) && (
            <div className="flex items-center gap-4 mb-4 text-sm">
              {review.size && (
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                  Size: {review.size}
                </span>
              )}
              {review.color && (
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                  Color: {review.color}
                </span>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
            <button
              onClick={() => handleHelpful(true)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
            >
              <ThumbsUp className="w-4 h-4" />
              Helpful ({review.helpful})
            </button>
            <button
              onClick={() => handleHelpful(false)}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition-colors"
            >
              <ThumbsDown className="w-4 h-4" />
              Not helpful ({review.notHelpful})
            </button>
            <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800 transition-colors">
              <Flag className="w-4 h-4" />
              Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
