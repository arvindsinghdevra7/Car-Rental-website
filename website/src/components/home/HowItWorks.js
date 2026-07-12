'use client';

import { FaCar, FaCalendarAlt, FaKey } from 'react-icons/fa';

// How It Works Steps Data
const STEPS = [
  {
    id: 1,
    title: 'Choose Car',
    description: 'Apni pasand ki car chunein hamare premium garage se.',
    icon: <FaCar className="text-4xl text-red-500" />
  },
  {
    id: 2,
    title: 'Select Dates',
    description: 'Check-in aur check-out ki dates easily select karein.',
    icon: <FaCalendarAlt className="text-4xl text-red-500" />
  },
  {
    id: 3,
    title: 'Drive Away',
    description: 'Aapki car ready hai! Pick up karein aur adventure start karein.',
    icon: <FaKey className="text-4xl text-red-500" />
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-zinc-900/40 text-white relative border-t border-zinc-900">
      
      {/* Background Radial Glow */}
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-red-600/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-red-500 uppercase tracking-widest text-sm font-bold">Booking Process</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">How It Works</h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-4"></div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          
          {/* Connector Line (Only for desktop) */}
          <div className="hidden md:block absolute top-[25%] left-[12%] right-[12%] h-[2px] bg-zinc-800/80 -z-0"></div>

          {STEPS.map((step, index) => (
            <div 
              key={step.id} 
              className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* Icon Circle Container */}
              <div className="w-20 h-20 bg-zinc-950 border border-zinc-800 group-hover:border-red-600/50 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:translate-y-[-4px] relative z-10">
                {step.icon}
                
                {/* Step Number Circle */}
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-xs font-bold border-2 border-zinc-950">
                  {step.id}
                </div>
              </div>

              {/* Step Text Contents */}
              <h3 className="text-xl font-bold mt-6 text-white group-hover:text-red-500 transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-zinc-400 text-sm mt-3 max-w-[260px] leading-relaxed">
                {step.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
