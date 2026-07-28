'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCar, FaMotorcycle, FaUserTie, FaArrowRight } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

export default function ServiceCategories() {
  const { openBooking } = useBooking();

  const services = [
    {
      id: 'self-drive',
      title: 'Self Drive Cars',
      description: 'Explore at your own pace with our premium self-drive cars.',
      icon: FaCar,
      image: '/hero-cars.webp',
      link: '/cars?category=Cars',
      action: 'link',
      buttonText: 'View Cars'
    },
    {
      id: 'bikes',
      title: 'Bikes & Scooters',
      description: 'Beat the traffic with our well-maintained two-wheelers.',
      icon: FaMotorcycle,
      image: '/bullet.webp',
      link: '/cars?category=Bike',
      action: 'link',
      buttonText: 'View Bikes'
    },
    {
      id: 'taxi-driver',
      title: 'Taxi With Driver',
      description: 'Relax and let our professional drivers take you anywhere.',
      icon: FaUserTie,
      image: '/creta.webp',
      link: '/cars', // Or a contact page, but user requested car page
      action: 'modal', // User wants them to go to car page, but we can also just open modal for them
      buttonText: 'Book Taxi'
    }
  ];

  return (
    <section className="py-12 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-red-600 font-bold tracking-wider uppercase text-sm sm:text-base block mb-2">
              Our Fleet Options
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Ride</span>
            </h2>
          </motion.div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-zinc-50 rounded-3xl overflow-hidden border border-zinc-100 hover:border-red-200 transition-all duration-500 shadow-sm hover:shadow-xl"
            >
              {/* Image Container */}
              <div className="relative h-48 sm:h-56 w-full bg-zinc-200 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg z-10">
                  <service.icon size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 relative z-10 bg-white">
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 mb-2 group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-500 mb-6 line-clamp-2">
                  {service.description}
                </p>

                {service.action === 'link' ? (
                  <Link 
                    href={service.link}
                    className="inline-flex items-center justify-between w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-3 px-5 rounded-xl transition-colors duration-300 group/btn"
                  >
                    <span>{service.buttonText}</span>
                    <FaArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link 
                    href={service.link}
                    className="inline-flex items-center justify-between w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-3 px-5 rounded-xl transition-colors duration-300 group/btn"
                  >
                    <span>{service.buttonText}</span>
                    <FaArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
