import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            aria-label="Scroll to Top"
            className="p-3 bg-white hover:bg-slate-50 text-slate-800 rounded-full shadow-lg border border-slate-200 transition-all hover:-translate-y-1"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Call Button */}
      <motion.a
        href="tel:+916366880315"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
        aria-label="Call Now"
        className="p-4 bg-primary text-white rounded-full shadow-xl hover:bg-primary-light transition-all flex items-center justify-center hover:-translate-y-1 border border-primary-light/20 relative group"
      >
        <Phone className="h-6 w-6 text-accent animate-pulse" />
        
        {/* Hover Label */}
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          Call +91 63668 80315
        </span>
      </motion.a>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/916366880315?text=Hello%20Keerthi%20Safety%20Nets,%20I%20would%20like%20to%20get%20a%20free%2520quote."
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        aria-label="WhatsApp Inquiry"
        className="p-4 bg-emerald-500 text-white rounded-full shadow-xl hover:bg-emerald-600 transition-all flex items-center justify-center hover:-translate-y-1 relative group"
      >
        <MessageSquare className="h-6 w-6" />

        {/* Hover Label */}
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none">
          WhatsApp Inquiry
        </span>
      </motion.a>
    </div>
  );
};
