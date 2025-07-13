'use client';

import { useState } from 'react';
import { Mail, Gift, ArrowRight, CheckCircle } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');
    }, 2000);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-green-500 to-emerald-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.2)_1px,transparent_0)] bg-[length:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>

          {/* Title */}
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Stay in the Loop
          </h2>

          {/* Description */}
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Be the first to know about new collections, exclusive offers, and
            fashion tips. Join our community of style enthusiasts!
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Gift className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Exclusive Offers
              </h3>
              <p className="text-green-100 text-sm">
                Get early access to sales and special discounts
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <CheckCircle className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">New Arrivals</h3>
              <p className="text-green-100 text-sm">
                Be the first to shop our latest collections
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <ArrowRight className="w-8 h-8 text-white mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">Style Tips</h3>
              <p className="text-green-100 text-sm">
                Weekly fashion inspiration and styling advice
              </p>
            </div>
          </div>

          {/* Newsletter Form */}
          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-green-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-white text-green-600 hover:bg-gray-100 disabled:bg-gray-300 px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:transform-none"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
              <p className="text-green-100 text-sm mt-3">
                No spam, unsubscribe at any time. We respect your privacy.
              </p>
            </form>
          ) : (
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-8 border border-white/30 max-w-md mx-auto">
              <CheckCircle className="w-12 h-12 text-white mx-auto mb-4" />
              <h3 className="text-white font-semibold text-xl mb-2">
                Welcome to the Family!
              </h3>
              <p className="text-green-100">
                Thank you for subscribing! Check your email for a special
                welcome offer.
              </p>
            </div>
          )}

          {/* Social Proof */}
          <div className="mt-12 text-center">
            <p className="text-green-100 text-sm mb-4">
              Join 50,000+ fashion enthusiasts
            </p>
            <div className="flex justify-center items-center gap-8 text-green-100">
              <div className="text-center">
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm">Subscribers</div>
              </div>
              <div className="w-px h-8 bg-green-400"></div>
              <div className="text-center">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm">Satisfaction</div>
              </div>
              <div className="w-px h-8 bg-green-400"></div>
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
