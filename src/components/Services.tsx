import React, { useState } from 'react';
import {
  Home,
  Bird,
  Baby,
  HardHat,
  Grid,
  Palmtree,
  Trophy,
  Factory,
  Layers,
  PawPrint,
  ArrowRight,
  CheckCircle,
  X,
  PhoneCall
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ServicesProps {
  onOpenQuoteWithService: (serviceName: string) => void;
}

interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  icon: React.ReactNode;
  benefits: string[];
  specs: string[];
  image: string;
}

export const Services: React.FC<ServicesProps> = ({ onOpenQuoteWithService }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'balcony',
      name: 'Balcony Safety Nets',
      shortDesc: 'Keep your balcony secure for family and pets without blocking fresh air and scenic views.',
      longDesc: 'Our balcony safety nets are made of high-density polyethylene (HDPE) monofilament with UV stabilizers. They are designed to withstand harsh weather conditions, including strong sunlight and rain, while keeping your loved ones safe from accidental falls.',
      icon: <Home className="h-8 w-8" />,
      benefits: ['High tensile strength', 'UV resistant & weather-proof', 'Transparent & aesthetic', 'No view obstruction'],
      specs: ['Mesh Size: 25mm - 40mm', 'Wire Thickness: 0.7mm - 1.5mm', 'Material: HDPE Copolymer', 'Breaking Strength: 90kg+'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'bird',
      name: 'Bird Protection Nets',
      shortDesc: 'Prevent pigeons and other birds from nesting on balconies, windows, and AC ledges.',
      longDesc: 'Tired of bird droppings and health hazards? Our bird protection nets provide a permanent, non-lethal, and highly effective barrier against pigeons and other birds. The nets are nearly invisible and do not restrict airflow.',
      icon: <Bird className="h-8 w-8" />,
      benefits: ['Hygienic & bird-friendly', 'Zero maintenance', 'Near-invisible appearance', 'Bridges duct areas'],
      specs: ['Mesh Size: 25mm (Small Birds) - 50mm (Pigeons)', 'Wire Thickness: 0.8mm - 1.2mm', 'Material: UV Stabilized Nylon', 'Color: Transparent / Black'],
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'child',
      name: 'Child Safety Nets',
      shortDesc: 'Heavy-duty safety nets designed to prevent kids from accidental falls from heights.',
      longDesc: 'Children are naturally curious. Protect them from balconies, staircases, and open windows. Our child safety nets are highly reinforced and anchored using specialized heavy-duty steel bolts to ensure absolute security.',
      icon: <Baby className="h-8 w-8" />,
      benefits: ['Bespoke high-rise anchoring', 'Impact resistant material', 'Smooth texture (no scrapes)', 'Peace of mind for parents'],
      specs: ['Mesh Size: 30mm - 40mm', 'Wire Thickness: 1.2mm - 2.0mm', 'Material: 100% Virgin Nylon', 'Load Capacity: Up to 150kg'],
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'construction',
      name: 'Construction Safety Nets',
      shortDesc: 'High-strength debris and fall protection nets for construction workers and sites.',
      longDesc: 'Safety is paramount on construction sites. Our construction safety nets prevent workers from falling and catch falling debris, protecting pedestrians and properties below. They comply with industrial safety regulations.',
      icon: <HardHat className="h-8 w-8" />,
      benefits: ['Heavy-duty fall arrest', 'Debris containment', 'Weather and rot resistant', 'OSHA compliant design'],
      specs: ['Mesh Size: 50mm - 100mm', 'Rope Diameter: 4mm - 12mm', 'Material: Polypropylene / Polyester', 'Certification: IS 5175 standard'],
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'duct',
      name: 'Duct Area Safety Nets',
      shortDesc: 'Cover vertical duct spaces in apartments to prevent bird nesting and trash collection.',
      longDesc: 'Vertical shafts and duct areas in apartment complexes are notorious for accumulating garbage and bird droppings. Our duct area safety nets seal these open spaces securely from top to bottom, keeping the premises clean and safe.',
      icon: <Grid className="h-8 w-8" />,
      benefits: ['Prevents trash accumulation', 'Blocks pigeon entry', 'Durable high-tension fit', 'Allows ventilation & light'],
      specs: ['Mesh Size: 40mm - 50mm', 'Wire Thickness: 1.0mm - 1.5mm', 'Material: HDPE Monofilament', 'Mounting: Stainless Steel Anchors'],
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'coconut',
      name: 'Coconut Tree Safety Nets',
      shortDesc: 'Protect people and vehicles from heavy falling coconuts with high-impact nets.',
      longDesc: 'Falling coconuts pose a serious threat to life and property. We install high-tensile strength safety nets around and under coconut trees in residential societies, resorts, and office complexes to catch coconuts safely.',
      icon: <Palmtree className="h-8 w-8" />,
      benefits: ['Prevents head injuries', 'Protects parked vehicles', 'Eco-friendly & tree-safe', 'High impact absorption'],
      specs: ['Mesh Size: 80mm - 100mm', 'Rope Thickness: 3.0mm - 5.0mm', 'Material: Nylon / PP Multi-strand', 'Lifespan: 5+ Years'],
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'sports',
      name: 'Sports Nets',
      shortDesc: 'Durable netting solutions for cricket pitches, football turf, and golf ranges.',
      longDesc: 'We specialize in installing professional sports nets for schools, colleges, residential societies, and commercial sports academies. From cricket practice nets to football boundary nets, we ensure high durability.',
      icon: <Trophy className="h-8 w-8" />,
      benefits: ['Impact absorption', 'Custom sizing & heights', 'Excellent elasticity', 'Indoor & Outdoor setups'],
      specs: ['Mesh Size: 20mm (Golf) - 50mm (Cricket) - 100mm (Football)', 'Material: Polyethylene / Nylon', 'UV Treatment: Yes', 'Borders: Overlocked rope edges'],
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'industrial',
      name: 'Industrial Safety Nets',
      shortDesc: 'Custom-fit netting for warehouses, factories, and industrial roofs.',
      longDesc: 'Protect your warehouse workers from falling inventory, and secure open industrial roofs. Our industrial nets are built for heavy-duty load retention and comply with factory safety audits.',
      icon: <Factory className="h-8 w-8" />,
      benefits: ['High load capacity', 'Protects inventory & staff', 'Fire retardant options', 'Corrosion-proof fittings'],
      specs: ['Material: High-tenacity Polypropylene', 'Breaking Load: Up to 500kg', 'Design: Knotless / Knotted options', 'Warranty: 3-5 Years'],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'invisible-grill',
      name: 'Invisible Grill Solutions',
      shortDesc: 'Modern, ultra-thin stainless steel cable grills for ultimate safety and views.',
      longDesc: 'Upgrade your traditional bulky iron grills to modern Invisible Grills. Made of high-tensile 316 marine-grade stainless steel cables coated with nylon, they provide robust security, are rust-proof, and keep your view completely unobstructed.',
      icon: <Layers className="h-8 w-8" />,
      benefits: ['Unobstructed panoramic view', 'Anti-rust 316 Stainless Steel', 'Cannot be cut with normal tools', 'Integrated alarm options'],
      specs: ['Cable Diameter: 2.0mm - 3.0mm', 'Tensile Strength: 1200kg+', 'Cable Gap: 2 to 4 inches', 'Coating: Nylon / Teflon'],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'pet',
      name: 'Pet Safety Nets',
      shortDesc: 'Reinforced, bite-resistant safety nets to keep cats and dogs safe near balconies.',
      longDesc: 'Pets love exploring balconies, but high-rise syndrome is a real danger. Our pet safety nets are constructed with smaller mesh sizes and reinforced materials that are highly resistant to pet scratching, biting, and clawing.',
      icon: <PawPrint className="h-8 w-8" />,
      benefits: ['Bite & scratch resistant', 'Tiny mesh prevents escaping', 'Pet-friendly soft material', 'Secure floor-to-ceiling fit'],
      specs: ['Mesh Size: 20mm - 30mm', 'Wire Thickness: 1.0mm - 1.8mm', 'Material: Reinforced Copolymer Nylon', 'Durability: 5+ Years'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-lightBg scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Our Safety Net Solutions
          </h2>
          <p className="text-slate-600">
            Keerthi Safety Nets provides premium safety netting services tailored for residential, commercial, and industrial structures across Karnataka.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-primary/20 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon Container */}
                <div className="p-4 bg-slate-50 text-primary group-hover:bg-primary group-hover:text-white rounded-2xl w-fit transition-all duration-300 mb-6 border border-slate-100">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <button
                onClick={() => setSelectedService(service)}
                className="text-primary hover:text-primary-dark font-semibold text-sm flex items-center gap-2 mt-auto w-fit transition-colors group/btn"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl z-10 flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 z-20 rounded-full p-1.5 bg-white/85 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Modal Image */}
              <div className="w-full md:w-2/5 relative h-48 md:h-auto">
                <img
                  src={selectedService.image}
                  alt={selectedService.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950/60 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 text-white z-10">
                  <span className="p-2 bg-accent rounded-xl text-white inline-block mb-2">
                    {selectedService.icon}
                  </span>
                  <h4 className="text-xl font-bold font-heading">{selectedService.name}</h4>
                </div>
              </div>

              {/* Modal Content */}
              <div className="w-full md:w-3/5 p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-heading">{selectedService.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {selectedService.longDesc}
                </p>

                {/* Key Benefits */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Key Benefits</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedService.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-700 text-xs">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Specifications */}
                <div className="mb-8 pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Specifications</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedService.specs.map((spec, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-100 p-2 rounded-lg text-slate-600 text-xs font-mono">
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      onOpenQuoteWithService(selectedService.name);
                      setSelectedService(null);
                    }}
                    className="flex-1 btn-accent py-3 font-semibold"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Get Free Quote
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="sm:px-6 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-full text-sm transition-all"
                  >
                    Back to Services
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
