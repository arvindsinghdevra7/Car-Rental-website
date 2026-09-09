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
              
              <div className="space-y-2 sm:space-y-5 text-zinc-500 font-medium leading-tight sm:leading-relaxed text-[10px] sm:text-sm lg:text-base line-clamp-6 sm:line-clamp-none">
                <p>
                  <strong className="text-zinc-900">Parth Car Rental</strong> is a self-drive car and bike rental business as well as the best travel agency in Udaipur for travellers, students and locals to explore Rajasthan on their own terms. We have a fleet of more than 50 well-maintained vehicles, ranging from hatchbacks like the Swift to rugged vehicles like the Thar and Ertiga, plus bikes and scooters for short city journeys. In addition to self-drive rental cars in Udaipur, you can also find a good taxi service in Udaipur if you prefer to be driven around. All bookings have documented proof, straightforward pricing and no hidden charges.
                </p>
                <p className="hidden sm:block">
                  With 24/7 roadside assistance, fully insured vehicles and 10,000+ happy journeys from our Chittor Road office, you can hire a car for a sightseeing tour of Udaipur from Parth Car Rental, the best Travel Agency in Udaipur.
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

          {/* Right Column: Image Collage */}
          <div className="w-1/2 lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 gap-2 sm:gap-4 h-[200px] sm:h-[350px] lg:h-[500px]"
            >
              {/* Image 1 (Large left) */}
              <div className="col-span-1 row-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-zinc-100">
                <Image
                  src="/welcome_thar_pichola.jpg"
                  alt="Mahindra Thar at Lake Pichola Udaipur"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              
              {/* Image 2 (Top right) */}
              <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
                <Image
                  src="/welcome_creta_highway.jpg"
                  alt="Scenic Highway Drive in Rajasthan"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              
              {/* Image 3 (Bottom right) */}
              <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden shadow-lg border border-zinc-100">
                <Image
                  src="/welcome_bullet_heritage.jpg"
                  alt="Royal Enfield Bullet in Udaipur Heritage Street"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
