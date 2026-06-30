import React, { useState } from 'react';
import { Eye, X, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryItem {
  id: number;
  category: string;
  title: string;
  image: string;
}

export const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Balcony Nets', 'Bird Nets', 'Child Safety Nets', 'Construction Nets', 'Duct Area Nets'];

  const items: GalleryItem[] = [
    {
      id: 1,
      category: 'Bird Nets',
      title: 'Anti-Pigeon Balcony Netting',
      image: '/project-1.jpg',
    },
    {
      id: 2,
      category: 'Balcony Nets',
      title: 'High-Rise Balcony Netting',
      image: '/project-2.jpg',
    },
    {
      id: 3,
      category: 'Balcony Nets',
      title: 'Invisible Grill Installation',
      image: '/project-3.jpg',
    },
    {
      id: 4,
      category: 'Balcony Nets',
      title: 'Balcony Safety Netting',
      image: '/project-4.jpg',
    },
    {
      id: 5,
      category: 'Construction Nets',
      title: 'Sports Turf Netting',
      image: '/project-5.jpg',
    },
    {
      id: 6,
      category: 'Balcony Nets',
      title: 'High-Rise Invisible Grill',
      image: '/project-6.jpg',
    },
    {
      id: 7,
      category: 'Balcony Nets',
      title: 'Modern Balcony Invisible Grill',
      image: '/project-7.jpg',
    },
    {
      id: 8,
      category: 'Balcony Nets',
      title: 'Balcony Safety Netting (Hill View)',
      image: '/project-8.jpg',
    },
    {
      id: 9,
      category: 'Duct Area Nets',
      title: 'Vertical Duct Area Netting',
      image: '/project-9.jpg',
    },
    {
      id: 10,
      category: 'Construction Nets',
      title: 'Sports Turf Netting (Facility)',
      image: '/project-10.jpg',
    },
    {
      id: 11,
      category: 'Duct Area Nets',
      title: 'Vertical Shaft Safety Netting',
      image: '/project-11.jpg',
    },
    {
      id: 12,
      category: 'Duct Area Nets',
      title: 'Professional Duct Net Installation',
      image: '/project-12.jpg',
    },
    {
      id: 13,
      category: 'Balcony Nets',
      title: 'Premium Invisible Grill Solution',
      image: '/project-13.jpg',
    },
    {
      id: 14,
      category: 'Balcony Nets',
      title: 'Balcony Cable Grill System',
      image: '/project-14.jpg',
    },
  ];

  const filteredItems = filter === 'All' ? items : items.filter((item) => item.category === filter);

  const openLightbox = (id: number) => {
    const index = items.findIndex((item) => item.id === id);
    setLightboxIndex(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? items.length - 1 : lightboxIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === items.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  const handleInquiry = () => {
    if (lightboxIndex !== null) {
      const item = items[lightboxIndex];
      const text = `Hello Keerthi Safety Nets, I am interested in your safety net services. I saw this project in your gallery: *${item.title} (${item.category})*. I would like to get a free quote.`;
      window.open(`https://wa.me/916366880315?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Recent Project Gallery
          </h2>
          <p className="text-slate-600">
            Take a look at some of our premium safety net installations across residential and commercial buildings across Karnataka.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="masonry-columns gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="masonry-item break-inside-avoid mb-6 relative rounded-2xl overflow-hidden group cursor-pointer shadow-md border border-slate-100"
                onClick={() => openLightbox(item.id)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <span className="p-2 bg-white/25 backdrop-blur-md rounded-full text-white">
                      <Eye className="h-5 w-5" />
                    </span>
                  </div>
                  
                  <div className="text-white">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h4 className="text-lg font-bold font-heading mt-1">{item.title}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4">
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute right-6 top-6 z-55 rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-55 rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            {/* Right Nav Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-55 rounded-full p-2 bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Lightbox Frame */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={items[lightboxIndex].image}
                alt={items[lightboxIndex].title}
                className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />

              {/* Caption and CTA */}
              <div className="w-full max-w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-white px-2 mt-2">
                <div className="text-center sm:text-left">
                  <span className="text-xs font-bold text-accent uppercase tracking-wider">
                    {items[lightboxIndex].category}
                  </span>
                  <h4 className="text-xl font-bold font-heading mt-0.5">{items[lightboxIndex].title}</h4>
                </div>
                <button
                  onClick={handleInquiry}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2.5 px-6 rounded-full flex items-center gap-2 text-sm transition-all shadow-md shadow-emerald-500/20"
                >
                  <MessageSquare className="h-4 w-4" />
                  Inquire on WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
