import HeroSection from '@/components/HeroSection';
import CategoryShowcase from '@/components/CategoryShowcase';
import InstagramFeed from '@/components/InstagramFeed';
import TestimonialsSection from '@/components/TestimonialsSection';
import NewsletterSignup from '@/components/NewsletterSignup';
import FeaturedProducts from '@/components/FeaturedProducts';
import SustainabilitySection from '@/components/SustainabilitySection';
import AboutMe from '@/components/AboutMe';

// Showcase Notice Component
function ShowcaseNotice() {
  return (
    <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-b border-blue-200">
      <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="bg-white rounded-2xl shadow-lg border border-blue-200 p-3 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            <div className="flex-shrink-0 flex justify-center sm:justify-start mb-2 sm:mb-0">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-base sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                🚀 Professional E-commerce Platform Demo
              </h3>
              <p className="text-xs sm:text-base text-gray-700 mb-4 sm:mb-6 leading-relaxed">
                Welcome to <strong>Buy More</strong> - a fully-featured
                e-commerce demonstration showcasing modern web development
                capabilities. This is a <strong>professional demo</strong> with
                sample data. When you purchase the complete web application,
                you&apos;ll get a fully operational e-commerce platform with
                real user authentication, payment processing, inventory
                management, and all modern e-commerce features.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:gap-6 lg:grid-cols-2">
                <div className="bg-blue-50 rounded-lg p-3 sm:p-4 border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2 text-xs sm:text-base">
                    ✨ What&apos;s Included:
                  </h4>
                  <ul className="text-xs sm:text-sm text-blue-800 space-y-1">
                    <li>• Complete user authentication system</li>
                    <li>• Real payment processing integration</li>
                    <li>• Inventory & order management</li>
                    <li>• Admin dashboard & analytics</li>
                    <li>• Mobile-responsive design</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-lg p-3 sm:p-4 border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2 text-xs sm:text-base">
                    💼 Ready to Launch?
                  </h4>
                  <p className="text-xs sm:text-sm text-green-800 mb-3">
                    Get your own professional e-commerce platform with this
                    exact design and functionality.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-green-700">
                    <svg
                      className="w-4 h-4 hidden sm:block"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="font-medium text-xs sm:text-sm break-all">
                      Contact: sabbirsobhani@gmail.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="">
        {/* Hero Section */}
        <HeroSection />

        {/* Showcase Notice */}
        <ShowcaseNotice />

        {/* Category Showcase */}
        <CategoryShowcase />

        {/* Featured Products */}
        <FeaturedProducts />

        {/* Instagram Feed */}
        <InstagramFeed />

        {/* Sustainability Section */}
        <SustainabilitySection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* About Me Section */}
        <AboutMe />

        {/* Newsletter Signup */}
        <NewsletterSignup />
      </main>
    </div>
  );
}
