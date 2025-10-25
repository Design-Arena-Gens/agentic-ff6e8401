/**
 * TuneEng Landing Page
 * Main page component that assembles all sections
 * 
 * Structure:
 * 1. Hero - Main headline with CTA buttons and 3D sphere
 * 2. Features - Four feature cards (Listen, Speak, Write, Read)
 * 3. About - "Built for the Bold" mission statement with laptop illustration
 * 4. Early Access - Benefits cards and testimonial
 * 5. Final CTA - Pre-registration form
 * 6. Footer - Links and social media
 * 
 * Technologies:
 * - Next.js 15 with App Router
 * - React 19
 * - Tailwind CSS for styling
 * - Framer Motion for animations
 */

import Hero from '@/components/Hero';
import Features from '@/components/Features';
import About from '@/components/About';
import EarlyAccess from '@/components/EarlyAccess';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section: Master English Communication with AI Precision */}
      <Hero />

      {/* Features Section: Four pillars of learning */}
      <Features />

      {/* About Section: Built for the Bold */}
      <About />

      {/* Early Access Section: Benefits and testimonials */}
      <EarlyAccess />

      {/* Final CTA Section: Pre-registration form */}
      <FinalCTA />

      {/* Footer: Links and copyright */}
      <Footer />
    </main>
  );
}
