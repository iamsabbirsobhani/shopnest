'use client';

import Image from 'next/image';
import {
  Mail,
  Code,
  Palette,
  Smartphone,
  Globe,
  Zap,
  CheckCircle,
  Github,
} from 'lucide-react';
import Link from 'next/link';

export default function AboutMe() {
  const services = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Full-Stack Development',
      description:
        'Modern web applications with React, Next.js, TypeScript, and Node.js',
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'UI/UX Design',
      description:
        'Beautiful, intuitive interfaces that enhance user experience',
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile & Desktop Apps',
      description: 'Cross-platform mobile apps and desktop applications',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Custom Software Solutions',
      description:
        'Tailored applications that solve your specific business needs',
    },
  ];

  const features = [
    'Custom Software Development',
    'Web Applications',
    'Mobile Apps (iOS/Android)',
    'Desktop Applications',
    'API Development',
    'Database Design',
    'Cloud Deployment',
    '24/7 Support & Maintenance',
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Zap className="w-4 h-4" />
              Meet the Developer
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Ready to Build Your Dream Software?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I design and engineer modern software solutions - from web apps to
              mobile apps, desktop applications to complex systems that solve
              real-world problems.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image & Info */}
            <div className="space-y-8">
              {/* Profile Card */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <div className="flex items-center gap-6 mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-blue-100 shadow-lg">
                      <Image
                        src="https://res.cloudinary.com/dxfwriq5h/image/upload/v1752492690/sabbir_pic/WhatsApp_Image_2025-07-14_at_17.22.50_67b3976a_pxqtxk.jpg"
                        alt="Sabbir Sobhani - Full Stack Developer"
                        width={96}
                        height={96}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      Sabbir Sobhani
                    </h3>
                    <p className="text-blue-600 font-semibold">
                      Software Engineer
                    </p>
                    <p className="text-gray-600 text-sm">
                      Full Stack Developer & Problem Solver
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <span className="text-sm">sabbirsobhani@gmail.com</span>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Github className="w-5 h-5 text-blue-500" />
                    <Link
                      href="https://github.com/iamsabbirsobhani"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:text-blue-600 transition-colors"
                    >
                      github.com/iamsabbirsobhani
                    </Link>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Globe className="w-5 h-5 text-blue-500" />
                    <span className="text-sm">Available for new projects</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <Link
                    href="mailto:sabbirsobhani@gmail.com?subject=Interested in E-commerce Development"
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Mail className="w-5 h-5" />
                    Get Your Quote
                  </Link>
                </div>
              </div>

              {/* Services Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/50 hover:bg-white transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                        {service.icon}
                      </div>
                      <h4 className="font-semibold text-gray-900">
                        {service.title}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Features & CTA */}
            <div className="space-y-8">
              {/* What You Get */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  What You&apos;ll Get
                </h3>
                <div className="grid gap-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Card */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Ready to Start?</h3>
                <p className="text-blue-100 mb-6">
                  Get your own professional e-commerce store with modern design,
                  fast performance, and all the features you need to succeed
                  online.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-100">
                    <CheckCircle className="w-5 h-5" />
                    <span>Custom design to match your brand</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-100">
                    <CheckCircle className="w-5 h-5" />
                    <span>Complete setup and deployment</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-100">
                    <CheckCircle className="w-5 h-5" />
                    <span>Ongoing support and maintenance</span>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href="mailto:sabbirsobhani@gmail.com?subject=Custom E-commerce Project Inquiry"
                    className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-gray-50 px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    <Mail className="w-5 h-5" />
                    Start Your Project
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Don&apos;t Miss Out on Your Perfect Store
              </h3>
              <p className="text-gray-600 mb-6">
                Every successful business starts with the right foundation. Let
                me build yours with cutting-edge technology and proven
                strategies.
              </p>
              <Link
                href="mailto:sabbirsobhani@gmail.com?subject=Free Consultation - E-commerce Development"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <Mail className="w-5 h-5" />
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
