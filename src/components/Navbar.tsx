import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  // Track scroll position to add background blur & active state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const scrollPosition = window.scrollY + 100;
      for (const item of menuItems) {
        const el = document.querySelector(item.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(href.substring(1));
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-md border-b border-slate-200/50'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 text-primary font-bold text-xl sm:text-2xl font-heading">
              <div className="bg-primary text-white p-1.5 rounded-lg">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-extrabold text-slate-900 tracking-tight">KEERTHI</span>
                <span className="text-xs text-accent font-semibold tracking-widest mt-0.5">SAFETY NETS</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === item.href.substring(1)
                      ? 'text-primary font-semibold'
                      : 'text-slate-600'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="tel:+916366880315"
                className="flex items-center gap-2 text-slate-700 hover:text-primary font-semibold text-sm px-4 py-2 rounded-full border border-slate-300 hover:border-primary transition-colors"
              >
                <Phone className="h-4 w-4 text-accent animate-pulse" />
                <span>+91 63668 80315</span>
              </a>
              <button
                onClick={onOpenQuote}
                className="bg-primary hover:bg-primary-light text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-premium hover:shadow-premium-hover transition-all"
              >
                Get Free Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <a
                href="tel:+916366880315"
                className="sm:hidden flex items-center justify-center p-2 rounded-full bg-slate-100 text-primary hover:bg-primary hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5 text-accent" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-700 hover:text-primary p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-35 w-3/4 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between lg:hidden"
            >
              <div className="mt-16">
                <div className="flex flex-col gap-4">
                  {menuItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-lg font-medium py-2 border-b border-slate-100 transition-colors ${
                        activeSection === item.href.substring(1)
                          ? 'text-primary font-bold'
                          : 'text-slate-600'
                      }`}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+916366880315"
                  className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 rounded-xl transition-all"
                >
                  <Phone className="h-5 w-5 text-accent" />
                  Call: +91 63668 80315
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-primary/20"
                >
                  Get Free Quote
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
