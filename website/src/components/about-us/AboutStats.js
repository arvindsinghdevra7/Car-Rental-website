'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Helper CountUp component
function CountUp({ to, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(to, 10);
    if (start === end) return;

    // Determine interval step time based on target number
    const totalMiliseconds = duration * 1000;
    let incrementTime = Math.abs(Math.floor(totalMiliseconds / end));
    
    // Safety boundaries to keep UI fluid
    if (incrementTime < 16) incrementTime = 16; 

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const STATS = [
  { id: 1, value: 50, suffix: '+', label: 'Premium Fleet Cars', desc: 'Top specification luxury SUVs and hatchbacks.' },
  { id: 2, value: 10, suffix: 'k+', label: 'Happy Customers', desc: 'Trips completed with smiles across Rajasthan.' },
  { id: 3, value: 5, suffix: '+', label: 'Years of Trust', desc: 'Providing top-quality rentals since 2020.' },
  { id: 4, value: 100, suffix: '%', label: 'Safety Rating', desc: 'Fully sanitized, fully insured vehicles.' }
];

export default function AboutStats() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 border-t border-zinc-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              className="p-6 sm:p-8 bg-white border border-zinc-200/80 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
            >
              <p className="text-3xl sm:text-5xl font-extrabold text-red-600">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </p>
              <h4 className="text-sm sm:text-base font-bold text-zinc-900 mt-2">
                {stat.label}
              </h4>
              <p className="text-zinc-400 text-xs mt-1">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
