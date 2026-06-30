import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

interface TestimonialItem {
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: TestimonialItem[] = [
    {
      name: 'Ramesh Kumar',
      role: 'Apartment Owner, Whitefield',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5,
      text: 'I called Keerthi Safety Nets for balcony safety net installation. They came for inspection on the same day and completed the installation within 3 hours. The team was highly professional, and the net quality is top-notch. Highly recommended!',
    },
    {
      name: 'Priya Sharma',
      role: 'Home Owner, Jayanagar',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5,
      text: 'Extremely satisfied with their bird protection net service. Pigeons were a huge mess on our windows, but the transparent nets installed by Keerthi Safety Nets solved the issue completely without blocking any light or view.',
    },
    {
      name: 'Amit Patel',
      role: 'Society Secretary, HSR Layout',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
      rating: 5,
      text: 'We hired them for duct area and balcony netting for our entire apartment society. They gave us a very competitive price, and the installation team worked safely with all proper safety gear. Their warranty support is also excellent.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-lightBg scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            What Our Customers Say
          </h2>
          <p className="text-slate-600">
            Read stories from homeowners, apartment residents, and business managers in Bangalore who trust us for their safety net requirements.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-premium hover:shadow-premium-hover transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-slate-100 group-hover:text-primary/10 transition-colors duration-300 pointer-events-none">
                <Quote className="h-12 w-12 transform rotate-180" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 italic">
                  "{test.text}"
                </p>
              </div>

              {/* Customer Profile */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100 mt-auto">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-100"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm font-heading">{test.name}</h4>
                  <p className="text-slate-500 text-xs mt-0.5">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
