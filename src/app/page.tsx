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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg border border-blue-200 p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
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
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                🚀 Professional E-commerce Platform Demo
              </h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Welcome to <strong>Buy More</strong> - a fully-featured
                e-commerce demonstration showcasing modern web development
                capabilities. This is a <strong>professional demo</strong> with
                sample data. When you purchase the complete web application,
                you&apos;ll get a fully operational e-commerce platform with
                real user authentication, payment processing, inventory
                management, and all modern e-commerce features.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    ✨ What&apos;s Included:
                  </h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Complete user authentication system</li>
                    <li>• Real payment processing integration</li>
                    <li>• Inventory & order management</li>
                    <li>• Admin dashboard & analytics</li>
                    <li>• Mobile-responsive design</li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">
                    💼 Ready to Launch?
                  </h4>
                  <p className="text-sm text-green-800 mb-3">
                    Get your own professional e-commerce platform with this
                    exact design and functionality.
                  </p>
                  <div className="flex items-center gap-2 text-green-700">
                    <svg
                      className="w-4 h-4"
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
                    <span className="font-medium">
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
