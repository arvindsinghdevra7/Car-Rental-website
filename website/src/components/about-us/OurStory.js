'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaCar, FaUserTie, FaShieldAlt } from 'react-icons/fa';

export default function OurStory() {
  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Image Banner */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative h-[250px] sm:h-[400px] rounded-3xl overflow-hidden shadow-lg border border-zinc-200/60"
          >
            <Image
              src="/about-story.webp"
              alt="Luxury Car Keys Handover"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          {/* Right Column: Text Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6 text-center lg:text-left"
          >
            <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold flex items-center justify-center lg:justify-start gap-2">
              <span className="w-6 sm:w-8 h-[2px] bg-red-600"></span>
              OUR STORY & MISSION
            </p>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-zinc-900">
              Providing Luxury Drives <br className="hidden sm:inline" />
              <span className="text-red-600">Since 2025</span>
            </h2>
            
            <p className="text-zinc-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
              We started with a single vision: to make renting a premium car honest, hassle-free, and accessible to everyone. 
              Based in Udaipur, Rajasthan, we have curated a collection of top-tier vehicles to elevate your journey, whether it is for a weekend trip, corporate event, or family travel.
            </p>

            {/* Feature Bullets List */}
            <div className="space-y-4 pt-4 max-w-md mx-auto lg:mx-0 text-left">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                  <FaCar className="text-red-600 text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Diverse Luxury Fleet</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Top-spec SUVs, hatchbacks, and sedans suited for Rajasthan terrain.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                  <FaUserTie className="text-red-600 text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Professional Chauffeurs</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Experienced, vetted drivers available on-demand for secure journeys.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                  <FaShieldAlt className="text-red-600 text-lg" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">100% Insured Trips</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Comprehensive insurance coverage on all fleet assets for absolute safety.</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
