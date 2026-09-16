'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaAngleRight } from 'react-icons/fa';

export default function WelcomeAbout() {
  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-row gap-4 sm:gap-8 lg:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="w-1/2 lg:w-1/2 space-y-2 sm:space-y-4 lg:space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h4 className="text-red-600 font-extrabold uppercase tracking-widest text-[10px] sm:text-xs lg:text-sm mb-1 sm:mb-2 flex items-center gap-1 sm:gap-2">
                <span className="w-3 sm:w-6 h-0.5 bg-red-600 inline-block"></span>
                Welcome To
              </h4>
              <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-zinc-900 leading-tight mb-2 sm:mb-6">
                Parth Car <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800"><br className="sm:hidden" />Rental</span>
              </h2>
              
              <div className="space-y-2 sm:space-y-4 text-zinc-600 font-medium leading-relaxed text-xs sm:text-sm lg:text-[15px]">
                <p>
                  Parth Car Rental is Udaipur&apos;s trusted, locally run car and bike rental company, offering self drive car rental in Udaipur, two-wheelers and chauffeur-driven taxis from our office on Chittor Road. Since starting out, we&apos;ve completed over 5,000 journeys for tourists, students, business travellers and families across Rajasthan, earning our name as the best car rental and best travel agency in Udaipur.
                </p>
                <p className="hidden sm:block">
                  Our fleet of 50+ vehicles ranges from easy city hatchbacks like the Swift to the Thar and Ertiga for outstation trips, all available on daily, weekly and monthly plans. Every car is fully insured, regularly serviced and comes with clear pricing and no hidden charges. If you&apos;d rather leave the driving to us, our Udaipur car hire and best taxi service in Udaipur covers airport taxi transfers, wedding car rental and sightseeing tours to Kumbhalgarh, Mount Abu, Chittorgarh and beyond.
                </p>
                <p className="hidden md:block">
                  Whether you&apos;re searching for a self drive car rental in Udaipur, want to rent a Thar for a weekend, or simply type &quot;car rental near me&quot; looking for a reliable ride for the day, we&apos;ll have you on the road quickly, with 24/7 roadside support the whole way.
                </p>
              </div>

              <div className="mt-4 sm:mt-8">
                <Link 
                  href="/about-us"
                  className="inline-flex items-center gap-1 sm:gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 px-3 sm:py-3 sm:px-8 rounded-full transition-colors duration-300 group shadow-lg shadow-red-600/20 text-[10px] sm:text-base"
                >
                  Read More
                  <FaAngleRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Single Featured Image (Ertiga) */}
          <div className="w-1/2 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-2xl border border-zinc-100 bg-zinc-50 w-full h-[180px] sm:h-[350px] lg:h-[460px]"
            >
              <Image
                src="/welcome_irtiga.png"
                alt="Maruti Ertiga Car Rental in Udaipur - Parth Car Rental"
                fill
                priority
                className="object-cover object-center hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 600px"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
