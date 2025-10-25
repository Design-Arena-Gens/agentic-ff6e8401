'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * Hero Section Component
 * Main landing section with headline, subheadline, CTA buttons, and animated 3D sphere
 * Features: 
 * - Animated text and button entrance
 * - Floating 3D sphere with gradient background
 * - Responsive layout for mobile and desktop
 * - Wave pattern background
 */
export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  const handlePreRegister = () => {
    setShowModal(true);
  };

  const handleWatchDemo = () => {
    alert('Demo video coming soon! Check back later.');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 wave-pattern">
      {/* Animated background circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-slow animation-delay-2000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-sm md:text-base text-blue-600 font-semibold mb-4 tracking-wide uppercase"
            >
              TuneEng: Tune in Fluency, Tune out Hesitancy
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Master English Communication with{' '}
              <span className="gradient-text">AI Precision</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Learn Listening, Reading, and Writing — guided by AI, perfected by practice.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={handlePreRegister}
                className="btn-primary px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Pre-Register Now
              </button>
              <button
                onClick={handleWatchDemo}
                className="px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg shadow-md hover:shadow-lg border-2 border-blue-600 transform hover:-translate-y-1 transition-all duration-300"
              >
                Watch Demo
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Floating Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Floating sphere with gradient */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-80 h-80"
            >
              {/* Main sphere */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full shadow-2xl opacity-90"></div>
              
              {/* Inner glow */}
              <div className="absolute inset-4 bg-gradient-to-tr from-blue-300 to-purple-400 rounded-full blur-sm"></div>
              
              {/* Highlight */}
              <div className="absolute top-8 left-8 w-32 h-32 bg-white rounded-full opacity-20 blur-xl"></div>
              
              {/* Orbiting ring */}
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0"
              >
                <div className="absolute top-1/2 left-0 w-4 h-4 bg-white rounded-full shadow-lg"></div>
              </motion.div>
            </motion.div>

            {/* Floating particles */}
            <motion.div
              animate={{
                y: [0, -30, 0],
                x: [0, 15, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-10 right-10 w-16 h-16 bg-blue-400 rounded-full opacity-30 blur-xl"
            ></motion.div>
            <motion.div
              animate={{
                y: [0, 30, 0],
                x: [0, -15, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-10 left-10 w-20 h-20 bg-purple-400 rounded-full opacity-30 blur-xl"
            ></motion.div>
          </motion.div>
        </div>
      </div>

      {/* Pre-registration Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Pre-Register for TuneEng</h3>
            <p className="text-gray-600 mb-6">Enter your email to get early access and exclusive updates.</p>
            <form onSubmit={(e) => {
              e.preventDefault();
              const email = (e.target as any).email.value;
              console.log('Pre-registration email:', email);
              alert(`Thank you! We'll notify you at ${email} when we launch.`);
              setShowModal(false);
            }}>
              <input
                type="email"
                name="email"
                required
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
}
