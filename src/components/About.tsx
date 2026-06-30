import React from 'react';
import { ShieldCheck, Target, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const values = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-primary" />,
      title: 'Safety First',
      description: 'We never compromise on safety. Our nets are double-stitched and anchored securely.',
    },
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: 'Quality Workmanship',
      description: 'Our experienced professionals install every net with extreme precision and care.',
    },
    {
      icon: <Heart className="h-6 w-6 text-primary" />,
      title: 'Customer Priority',
      description: 'Your satisfaction is our goal. We offer timely service and transparent pricing.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Visual Grid */}
          <div className="lg:col-span-6 relative">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl z-10 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                alt="Safe balcony overlooking city"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
            </motion.div>

            {/* Overlapping Small Image */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute -bottom-10 -right-6 w-1/2 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white hidden sm:block aspect-[4/3]"
            >
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"
                alt="Balcony safety installation"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
              className="absolute -top-6 -left-6 bg-accent text-white p-5 rounded-2xl shadow-xl z-20 flex flex-col items-center justify-center text-center w-32 h-32"
            >
              <Award className="h-8 w-8 mb-1" />
              <span className="text-2xl font-black leading-none">3+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Years of Trust</span>
            </motion.div>

            {/* Decorative Background Blob */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />
          </div>

          {/* Right Column: Text & Content */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider"
              >
                <span>Who We Are</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading leading-tight"
              >
                About Keerthi Safety Nets
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-600 leading-relaxed text-lg"
              >
                Keerthi Safety Nets is one of Karnataka's trusted safety net installation companies, offering premium-quality safety solutions for residential, commercial, and industrial properties.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-slate-600 leading-relaxed"
              >
                We specialize in durable, UV-resistant safety nets installed by experienced professionals. Customer safety, quality workmanship, and timely service are our top priorities.
              </motion.p>
            </div>

            {/* Core Values List */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1 p-2 bg-slate-50 rounded-xl border border-slate-100">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{value.title}</h3>
                    <p className="text-slate-600 text-sm mt-0.5">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
