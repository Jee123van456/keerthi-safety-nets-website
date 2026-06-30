import React from 'react';
import {
  Users,
  Gem,
  Sun,
  IndianRupee,
  Zap,
  ShieldCheck,
  Headphones,
  Lock
} from 'lucide-react';
import { motion } from 'framer-motion';

interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const WhyChooseUs: React.FC = () => {
  const features: FeatureItem[] = [
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Experienced Installation Team',
      description: 'Our certified technicians are highly skilled in installing safety nets on high-rise buildings and complex structures.',
    },
    {
      icon: <Gem className="h-6 w-6" />,
      title: 'Premium Quality Materials',
      description: 'We source only 100% virgin nylon and high-density copolymer materials for long-lasting durability.',
    },
    {
      icon: <Sun className="h-6 w-6" />,
      title: 'UV Resistant Nets',
      description: 'Our nets are treated with UV stabilizers to withstand intense sunlight, preventing fading, brittleness, and tearing.',
    },
    {
      icon: <IndianRupee className="h-6 w-6" />,
      title: 'Affordable Pricing',
      description: 'Get premium safety solutions at competitive market prices with no hidden charges. Free quotes and inspections.',
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Fast Installation',
      description: 'We value your time. Most installations are completed on the same day or within 24 hours of booking.',
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: 'Warranty Support',
      description: 'All our safety net installations come with a written warranty of up to 5+ years against manufacturing defects.',
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: 'Excellent Customer Service',
      description: 'Our support team is available 365 days a year to answer your queries and provide prompt after-sales support.',
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: 'Safe & Secure Installation',
      description: 'We use industrial-grade anchor bolts, double-locking systems, and safety harnesses during installation.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            Why Keerthi
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Why Choose Keerthi Safety Nets?
          </h2>
          <p className="text-slate-600">
            We are dedicated to providing Karnataka with top-tier safety net installations that combine safety, quality, and affordability.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:bg-white hover:border-primary/20 hover:shadow-premium transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="p-3 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white rounded-xl w-fit transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-primary transition-colors font-heading">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
