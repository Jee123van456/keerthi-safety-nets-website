import React, { useEffect, useState, useRef } from 'react';
import { Smile, Trophy, MapPin } from 'lucide-react';
import { useInView } from 'framer-motion';

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const StatCard: React.FC<{ stat: StatItem }> = ({ stat }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.value;
      if (start === end) return;

      const duration = 1.5; // seconds
      const totalMiliseconds = duration * 1000;
      const stepTime = Math.max(Math.floor(totalMiliseconds / end), 15);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, stat.value]);

  return (
    <div ref={ref} className="flex flex-col items-center p-6 text-center text-slate-900">
      <div className="p-4 bg-primary/5 rounded-2xl text-primary mb-4 border border-primary/10">
        {stat.icon}
      </div>
      <span className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading flex items-center text-slate-900">
        {count.toLocaleString()}
        <span className="text-accent ml-1">{stat.suffix}</span>
      </span>
      <span className="text-slate-505 text-sm font-bold mt-2 uppercase tracking-widest text-[10px]">
        {stat.label}
      </span>
    </div>
  );
};

export const Stats: React.FC = () => {
  const stats: StatItem[] = [
    {
      icon: <Trophy className="h-7 w-7 text-primary" />,
      value: 15000,
      suffix: '+',
      label: 'Projects Completed',
    },
    {
      icon: <Smile className="h-7 w-7 text-primary" />,
      value: 12000,
      suffix: '+',
      label: 'Happy Customers',
    },
    {
      icon: <MapPin className="h-7 w-7 text-primary" />,
      value: 25,
      suffix: '+',
      label: 'Service Locations',
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 bg-white border-y border-slate-100 overflow-hidden">
      {/* Subtle light background accents */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[30%] h-full bg-gradient-to-l from-slate-50 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30%] h-full bg-gradient-to-r from-slate-50 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y-0 sm:divide-x-0 lg:divide-x lg:divide-slate-100">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};
