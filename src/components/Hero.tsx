import React from 'react';
import { Shield, CheckCircle2, PhoneCall, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const trustBadges = [
    'Same Day Installation',
    'Premium UV Resistant Nets',
    'Experienced Professionals',
    'Affordable Pricing',
    'Warranty Support',
  ];

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/916366880315?text=Hello%20Keerthi%20Safety%20Nets,%20I%20would%20like%20to%20get%20a%20free%20quote.',
      '_blank'
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-white text-slate-900"
    >
      {/* Background Image with Light Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80"
          alt="Modern high-rise apartments in Karnataka"
          className="w-full h-full object-cover object-center opacity-[0.07] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-white via-white/95 to-primary/5" />
      </div>

      {/* Decorative Floating Shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-heading leading-tight text-slate-900"
            >
              Protect What Matters Most with{' '}
              <span className="text-primary">Professional</span> Safety Net Installation
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-650 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Keerthi Safety Nets provides high-quality safety net installation services for homes, apartments, offices, schools, hospitals, balconies, construction sites, and commercial buildings across Karnataka.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onOpenQuote}
                className="w-full sm:w-auto btn-accent text-lg px-8 py-4 font-bold"
              >
                <PhoneCall className="h-5 w-5" />
                Get Free Quote
              </button>
              <button
                onClick={handleWhatsApp}
                className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/25 hover:shadow-xl hover:-translate-y-0.5"
              >
                <MessageSquare className="h-5 w-5" />
                WhatsApp Now
              </button>
            </motion.div>

            {/* Trust Badges for Mobile & Tablet (Horizontal Wrap) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-y-3 gap-x-6 pt-4 text-slate-600 border-t border-slate-200"
            >
              {trustBadges.map((badge, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4.5 w-4.5 text-accent flex-shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Hero Visual Card / Quick Info */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="bg-slate-50 border border-slate-200/80 backdrop-blur-md p-8 rounded-3xl shadow-premium relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-accent rounded-full" />
                Why Keerthi Safety Nets?
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 border border-primary/10 rounded-2xl text-primary">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">100% Secure Installations</h4>
                    <p className="text-slate-600 text-sm mt-1">We use premium heavy-duty anchors and UV resistant nets for double protection.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 border border-primary/10 rounded-2xl text-primary">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Experienced Team</h4>
                    <p className="text-slate-600 text-sm mt-1">Our technicians have 10+ years of experience installing nets on high-rise structures.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 border border-primary/10 rounded-2xl text-primary">
                    <PhoneCall className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Express Same Day Service</h4>
                    <p className="text-slate-600 text-sm mt-1">Book an inspection and get your safety nets installed on the same day.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-250 text-center">
                <p className="text-slate-500 text-xs font-medium">Serving all residential & commercial areas in Karnataka</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
