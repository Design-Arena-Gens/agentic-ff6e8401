'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * Early Access Section Component
 * Highlights benefits of early access registration
 * Features:
 * - Three benefit cards with icons
 * - Testimonial quote from user
 * - Animated cards on scroll
 * - Gradient backgrounds and shadows
 */
export default function EarlyAccess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const benefits = [
    {
      id: 1,
      title: 'Premium Tests Access',
      description: 'Access 10 premium LSRW tests for free',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      title: 'Expert HR Session',
      description: 'Invite to an expert HR session + supporter badge',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      id: 3,
      title: 'Priority Support',
      description: 'Get instant updates and priority support from our team',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: 'from-pink-500 to-pink-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4 shadow-lg">
            LIMITED EARLY ACCESS
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What You Get in Early Access
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be among the first to experience the future of English fluency with exclusive perks
          </p>
        </motion.div>

        {/* Benefit Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.id}
              variants={itemVariants}
              className="card-hover"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 h-full">
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${benefit.gradient} text-white mb-6 shadow-lg`}>
                  {benefit.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-1 shadow-2xl">
            <div className="bg-white rounded-3xl p-8 md:p-12">
              {/* Quote Icon */}
              <div className="flex justify-center mb-6">
                <svg className="w-16 h-16 text-blue-500 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Quote Text */}
              <blockquote className="text-center">
                <p className="text-2xl md:text-3xl font-medium text-gray-900 mb-6 italic">
                  "I wish I had this during my campus interviews."
                </p>
                <footer className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    A
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Arjun Sharma</div>
                    <div className="text-sm text-gray-600">Software Engineer, Google</div>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>

          {/* Additional testimonial badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            <div className="bg-white rounded-full px-6 py-3 shadow-md border border-blue-100">
              <span className="text-yellow-500 font-bold">⭐⭐⭐⭐⭐</span>
              <span className="ml-2 text-gray-700 font-medium">4.9/5 Rating</span>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-md border border-purple-100">
              <span className="text-purple-600 font-bold">🎓</span>
              <span className="ml-2 text-gray-700 font-medium">Trusted by 5,000+ Students</span>
            </div>
            <div className="bg-white rounded-full px-6 py-3 shadow-md border border-pink-100">
              <span className="text-pink-600 font-bold">🚀</span>
              <span className="ml-2 text-gray-700 font-medium">95% Success Rate</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
