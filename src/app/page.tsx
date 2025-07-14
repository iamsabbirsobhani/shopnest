import HeroSection from '@/components/HeroSection';
import CategoryShowcase from '@/components/CategoryShowcase';
import InstagramFeed from '@/components/InstagramFeed';
import TestimonialsSection from '@/components/TestimonialsSection';
import NewsletterSignup from '@/components/NewsletterSignup';
import FeaturedProducts from '@/components/FeaturedProducts';
import SustainabilitySection from '@/components/SustainabilitySection';
import AboutMe from '@/components/AboutMe';

export default async function Home() {
  return (
    <div className="min-h-screen bg-white">
      <main className="">
        {/* Hero Section */}
        <HeroSection />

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
