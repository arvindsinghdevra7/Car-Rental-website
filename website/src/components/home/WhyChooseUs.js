'use client';

import { FaHeadphones, FaTags, FaShieldAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

// Key Features Data
const FEATURES = [
  {
    id: 1,
    title: '24/7 Roadside Support',
    description: 'Our dedicated support team is available round-the-clock to assist you in case of any breakdowns or road emergencies.',
    icon: <FaHeadphones className="text-2xl sm:text-3xl text-red-600" />,
    badgeColor: 'border-red-100 bg-red-50/50'
  },
  {
    id: 2,
    title: 'No Hidden Charges',
    description: 'Enjoy absolute billing transparency. What you see on screen is exactly what you pay, with no unexpected fees.',
    icon: <FaTags className="text-2xl sm:text-3xl text-red-600" />,
    badgeColor: 'border-red-100 bg-red-50/50'
  },
  {
    id: 3,
    title: 'Fully Insured Vehicles',
    description: 'Drive with complete peace of mind. All our cars are fully covered with premium insurance protection.',
    icon: <FaShieldAlt className="text-2xl sm:text-3xl text-red-600" />,
    badgeColor: 'border-red-100 bg-red-50/50'
  }
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#f5f3ef] text-zinc-900 relative overflow-hidden">
      
      {/* Subtle Glow Accent */}
      <div className="absolute bottom-0 right-0 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-red-600/[0.02] rounded-full blur-[100px] sm:blur-[150px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Stats Pitch */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 space-y-4 sm:space-y-6 text-center lg:text-left"
          >
            <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold flex items-center justify-center lg:justify-start gap-2">
              <span className="w-6 sm:w-8 h-[2px] bg-red-600"></span>
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-zinc-900">
              We Value Your <br className="hidden lg:inline" />
              <span className="text-red-600">Safety & Comfort</span>
            </h2>
            <p className="text-zinc-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
              ParthCarRental does not just rent cars; we guarantee a smooth, reliable, and secure driving experience. 
              Our premium maintenance standards and honest pricing policy set us apart.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-6 border-t border-zinc-200 max-w-md mx-auto lg:mx-0">
              <div>
                <p className="text-3xl sm:text-4xl font-extrabold text-red-600">50+</p>
                <p className="text-zinc-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mt-1">Premium Fleet Cars</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-extrabold text-red-600">10k+</p>
                <p className="text-zinc-400 text-[10px] sm:text-xs uppercase tracking-wider font-semibold mt-1">Happy Journeys</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Feature Cards Stack */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 space-y-4 sm:space-y-6 w-full"
          >
            {FEATURES.map((feature) => (
              <motion.div 
                key={feature.id}
                variants={itemVariants}
                className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5 p-5 sm:p-6 bg-white border border-zinc-200/80 rounded-xl sm:rounded-2xl hover:border-red-600/30 transition-all duration-300 group hover:translate-y-[-4px] shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
              >
                {/* Icon Container */}
                <div className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 shadow-sm ${feature.badgeColor}`}>
                  {feature.icon}
                </div>

                {/* Text Context */}
                <div className="space-y-1 sm:space-y-1.5 w-full">
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto sm:mx-0">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>

    </section>
  );
}