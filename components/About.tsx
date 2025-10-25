'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * About Section Component
 * "Built for the Bold" - explains TuneEng's mission and approach
 * Features:
 * - Centered laptop illustration with waveform background
 * - Mission statement and value proposition
 * - Animated entrance on scroll
 * - Responsive layout with visual appeal
 */
export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white opacity-50"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide mb-3">
              Our Mission
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Built for the <span className="gradient-text">Bold</span>
            </h3>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                TuneEng is revolutionizing English language learning with cutting-edge AI technology. 
                We understand that fluency isn't just about knowing rules—it's about confident, 
                natural communication in real-world situations.
              </p>
              <p>
                Our AI-driven platform analyzes your speaking patterns, writing style, listening 
                comprehension, and reading speed to provide personalized feedback that adapts to 
                your unique learning journey. Whether you're preparing for interviews, presentations, 
                or simply want to communicate more effectively, TuneEng is your trusted companion.
              </p>
              <p>
                <strong className="text-gray-900">The bold don't hesitate.</strong> They embrace 
                challenges, learn from mistakes, and continuously improve. With TuneEng, you'll 
                transform hesitation into confidence, one conversation at a time.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 grid grid-cols-3 gap-6"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">98%</div>
                <div className="text-sm text-gray-600 mt-1">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">50K+</div>
                <div className="text-sm text-gray-600 mt-1">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600">24/7</div>
                <div className="text-sm text-gray-600 mt-1">AI Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Laptop Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              {/* Waveform background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-full h-64 opacity-20" viewBox="0 0 200 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#3B82F6', stopOpacity: 1 }} />
                      <stop offset="50%" style={{ stopColor: '#8B5CF6', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#EC4899', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  <path d="M0,50 Q10,20 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50" 
                        stroke="url(#waveGradient)" 
                        strokeWidth="2" 
                        fill="none"
                        strokeLinecap="round">
                    <animate 
                      attributeName="d" 
                      dur="3s" 
                      repeatCount="indefinite"
                      values="M0,50 Q10,20 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50;
                              M0,50 Q10,80 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50;
                              M0,50 Q10,20 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50"
                    />
                  </path>
                  <path d="M0,50 Q10,35 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50" 
                        stroke="url(#waveGradient)" 
                        strokeWidth="2" 
                        fill="none"
                        strokeLinecap="round"
                        opacity="0.5">
                    <animate 
                      attributeName="d" 
                      dur="2.5s" 
                      repeatCount="indefinite"
                      values="M0,50 Q10,35 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50;
                              M0,50 Q10,65 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50;
                              M0,50 Q10,35 20,50 T40,50 T60,50 T80,50 T100,50 T120,50 T140,50 T160,50 T180,50 T200,50"
                    />
                  </path>
                </svg>
              </div>

              {/* Laptop mockup */}
              <div className="relative z-10 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 border-4 border-gray-700">
                {/* Screen */}
                <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-lg aspect-video flex items-center justify-center overflow-hidden relative">
                  {/* Dashboard UI mockup */}
                  <div className="absolute inset-0 bg-white m-2 rounded-md p-4 overflow-hidden">
                    <div className="space-y-3">
                      {/* Header bar */}
                      <div className="h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                      
                      {/* Content area */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-20 bg-blue-100 rounded"></div>
                        <div className="h-20 bg-purple-100 rounded"></div>
                      </div>
                      
                      {/* Progress bars */}
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                            initial={{ width: '0%' }}
                            animate={isInView ? { width: '75%' } : { width: '0%' }}
                            transition={{ delay: 0.5, duration: 1.5 }}
                          ></motion.div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                            initial={{ width: '0%' }}
                            animate={isInView ? { width: '60%' } : { width: '0%' }}
                            transition={{ delay: 0.7, duration: 1.5 }}
                          ></motion.div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-pink-500 to-pink-600"
                            initial={{ width: '0%' }}
                            animate={isInView ? { width: '85%' } : { width: '0%' }}
                            transition={{ delay: 0.9, duration: 1.5 }}
                          ></motion.div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Keyboard */}
                <div className="mt-2 h-2 bg-gray-700 rounded-b-lg"></div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-6 -right-6 bg-white rounded-full px-6 py-3 shadow-lg border-2 border-blue-200"
              >
                <div className="text-sm font-bold text-blue-600">AI-Powered</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
