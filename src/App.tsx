import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { InstagramReelSection } from './components/InstagramReelSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialProofSection } from './components/SocialProofSection';
import { LocationAndHours } from './components/LocationAndHours';
import { FaqSection } from './components/FaqSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sticky Header with top bar */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* High-Impact Humanized Hero */}
        <Hero />

        {/* Human Story & Care Philosophy */}
        <AboutSection />

        {/* Video Reel Section */}
        <InstagramReelSection />

        {/* Essential Services */}
        <ServicesSection />

        {/* Authentic Customer Reviews */}
        <SocialProofSection />

        {/* Location, Google Map & Opening Hours */}
        <LocationAndHours />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Final Warm CTA */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
