'use client';

import { Leaf, Recycle, Heart, Globe, Users, Award } from 'lucide-react';

const sustainabilityFeatures = [
  {
    icon: Leaf,
    title: 'Eco-Friendly Materials',
    description:
      'We use sustainable and organic materials that are kind to our planet',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Recycle,
    title: 'Circular Fashion',
    description: 'Our products are designed for longevity and recyclability',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Heart,
    title: 'Ethical Production',
    description:
      'Fair labor practices and safe working conditions for all workers',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Globe,
    title: 'Carbon Neutral',
    description:
      'We offset our carbon footprint through verified environmental projects',
    color: 'from-purple-500 to-violet-500',
  },
];

const sustainabilityStats = [
  {
    icon: Users,
    title: '10,000+',
    description: 'Workers supported',
    color: 'text-blue-600',
  },
  {
    icon: Award,
    title: '100%',
    description: 'Ethical certified',
    color: 'text-green-600',
  },
  {
    icon: Leaf,
    title: '50%',
    description: 'Carbon reduced',
    color: 'text-emerald-600',
  },
  {
    icon: Recycle,
    title: '80%',
    description: 'Materials recycled',
    color: 'text-cyan-600',
  },
];

export default function SustainabilitySection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Leaf className="w-4 h-4" />
            Our Commitment
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Fashion with Purpose
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We believe in creating beautiful fashion that doesn&apos;t
            compromise our planet&apos;s future. Every product tells a story of
            sustainability, ethics, and innovation.
          </p>
        </div>

        {/* Sustainability Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {sustainabilityFeatures.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-green-200"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h3>
            <p className="text-lg text-gray-600">
              Real results from our commitment to sustainable fashion
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {sustainabilityStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-2xl mb-4 ${stat.color}`}
                >
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  {stat.title}
                </div>
                <div className="text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Join the Sustainable Fashion Movement
            </h3>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Every purchase you make supports our mission to create a more
              sustainable future for fashion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                <Leaf className="w-5 h-5" />
                Shop Sustainable
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
