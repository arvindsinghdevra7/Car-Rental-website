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
      imageClass: 'object-cover',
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
      imageClass: 'object-cover',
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
      imageClass: 'object-cover',
      link: '/cars', 
      action: 'modal',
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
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
              <div className="relative h-32 sm:h-60 md:h-72 w-full bg-zinc-100 overflow-hidden shrink-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className={`${service.imageClass} object-center group-hover:scale-110 transition-transform duration-700 ease-in-out`}
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                
                {/* Icon Badge */}
                <div className="absolute top-2 sm:top-4 left-2 sm:left-4 w-6 h-6 sm:w-10 sm:h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg z-10 text-[10px] sm:text-base">
                  <service.icon />
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-6 lg:p-8 relative z-10 bg-white flex flex-col flex-grow">
                <h3 className="text-xs sm:text-xl md:text-2xl font-black text-zinc-900 mb-1 sm:mb-2 group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="hidden sm:block text-xs md:text-sm text-zinc-500 mb-6 line-clamp-2 flex-grow">
                  {service.description}
                </p>

                {service.action === 'link' ? (
                  <Link 
                    href={service.link}
                    className="mt-auto inline-flex items-center justify-between w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-1.5 px-3 sm:py-3 sm:px-5 rounded-lg sm:rounded-xl transition-colors duration-300 group/btn text-[10px] sm:text-base"
                  >
                    <span>{service.buttonText}</span>
                    <FaArrowRight className="hidden sm:block transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link 
                    href={service.link}
                    className="mt-auto inline-flex items-center justify-between w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-1.5 px-3 sm:py-3 sm:px-5 rounded-lg sm:rounded-xl transition-colors duration-300 group/btn text-[10px] sm:text-base"
                  >
                    <span>{service.buttonText}</span>
                    <FaArrowRight className="hidden sm:block transform group-hover/btn:translate-x-1 transition-transform" />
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
