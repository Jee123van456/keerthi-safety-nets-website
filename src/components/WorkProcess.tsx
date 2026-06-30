import React from 'react';
import { FileText, Wrench, ShieldAlert, Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const WorkProcess: React.FC = () => {
  const steps: ProcessStep[] = [
    {
      step: '01',
      title: 'Site Inspection',
      description: 'Our team visits your location to measure the area, inspect safety parameters, and understand your needs.',
      icon: <Search className="h-6 w-6" />,
    },
    {
      step: '02',
      title: 'Free Quotation',
      description: 'We provide an instant, transparent price estimate with no hidden fees based on the measurements.',
      icon: <FileText className="h-6 w-6" />,
    },
    {
      step: '03',
      title: 'Professional Installation',
      description: 'Our experienced technicians install the premium safety nets using heavy-duty anchoring equipment.',
      icon: <Wrench className="h-6 w-6" />,
    },
    {
      step: '04',
      title: 'Final Quality Check',
      description: 'We perform a rigorous tension and safety check to ensure the installation is perfectly secure.',
      icon: <ShieldAlert className="h-6 w-6" />,
    },
  ];

  return (
    <section id="work-process" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-heading">
            Our 4-Step Work Process
          </h2>
          <p className="text-slate-600">
            We follow a streamlined, professional process to ensure your safety nets are installed perfectly and safely.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[43px] left-[12%] right-[12%] h-[3px] bg-slate-200 -z-10">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="h-full bg-primary"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                {/* Icon & Step Number Bubble */}
                <div className="relative mb-6">
                  {/* Outer glowing circle on hover */}
                  <div className="absolute inset-0 bg-primary/20 rounded-full scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" />
                  
                  {/* Main Icon Container */}
                  <div className="relative z-10 p-5 bg-white border-4 border-slate-50 text-primary group-hover:text-white group-hover:bg-primary rounded-full shadow-md transition-all duration-300">
                    {step.icon}
                  </div>

                  {/* Step Number Badge */}
                  <div className="absolute -top-1.5 -right-1.5 bg-accent text-white font-black text-[10px] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {step.step}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2 px-4 lg:px-0">
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-primary transition-colors font-heading">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
