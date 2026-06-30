import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How long does installation take?',
      answer: 'Typically, a standard balcony or window installation takes between 2 to 4 hours. Once our team arrives at your site, they work efficiently to ensure a quick and secure setup. For larger commercial or industrial projects, the timeline is decided during the site inspection.',
    },
    {
      question: 'Are your nets UV resistant?',
      answer: 'Yes, all our safety nets are UV-stabilized. They are specifically manufactured to withstand harsh tropical sunlight, heavy monsoon rains, and temperature variations without degrading, losing strength, or becoming brittle.',
    },
    {
      question: 'Do you provide warranty?',
      answer: 'Absolutely. We provide a written warranty of 3 to 5+ years on our premium safety nets (nylon and HDPE). The warranty covers manufacturing defects, premature tearing, or weathering issues. We also offer prompt support if any adjustments are needed.',
    },
    {
      question: 'Can I book a free inspection?',
      answer: 'Yes, we offer 100% free site inspection, measurement, and quotation services across Karnataka. There are no hidden charges or obligations. Simply call us, message on WhatsApp, or fill out our quote form, and we will schedule a visit at your convenience.',
    },
    {
      question: 'Which areas do you serve?',
      answer: 'We provide safety net installation services across all areas of Karnataka. This includes Hospet, Vijayanagara, Bangalore, Hubli-Dharwad, Mysore, Belgaum, Davanagere, Bellary, Koppal, and all other major cities and towns in Karnataka.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600">
            Got questions about our safety net installation? Find quick answers to the most common queries below.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-150 rounded-2xl overflow-hidden transition-all duration-300 bg-slate-50 hover:bg-white hover:shadow-premium"
              >
                {/* Accordion Header Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left font-bold text-slate-900 hover:text-primary transition-colors focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-heading pr-4">{faq.question}</span>
                  <span className={`p-1.5 rounded-full bg-white border border-slate-200 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary border-primary/20' : ''}`}>
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>

                {/* Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-white pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
