'use client';

import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaRoute } from 'react-icons/fa';

export default function LocationSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#fbfbfa] text-zinc-900 relative border-t border-zinc-100 overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] sm:w-[500px] h-[150px] sm:h-[250px] bg-red-650/[0.015] rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-20 space-y-3">
          <p className="text-red-650 uppercase tracking-widest text-xs sm:text-sm font-black">Find Us</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900">Our Office Location</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-650 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-sm max-w-lg mx-auto pt-2">
            Visit our physical office in Udaipur. Clean documentation checks, key handovers, and quick fleet verification happen here.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Side: Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-zinc-200/60 p-6 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.02)] border-zinc-100 space-y-8 relative overflow-hidden group">
            
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">Parth Car & Scooter Rental</h3>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Located near Chittor Road, Udaipur. A highly accessible spot for self-drive enthusiasts looking to explore Rajasthan.
              </p>
            </div>

            {/* Contacts Info */}
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-650/10 text-red-650 rounded-xl flex items-center justify-center shrink-0 border border-red-500/10">
                  <FaMapMarkerAlt size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Office Address</h4>
                  <p className="text-xs sm:text-sm font-bold text-zinc-800 mt-1 leading-relaxed">
                    6, Chittor Rd, Before Transport Nagar, Adarsh Nagar, Nakoda Nagar, Udaipur, Rajasthan 313001
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-650/10 text-red-650 rounded-xl flex items-center justify-center shrink-0 border border-red-500/10">
                  <FaPhoneAlt size={14} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Call Support</h4>
                  <p className="text-xs sm:text-sm font-bold text-zinc-800 mt-1">
                    +91 86192 21676
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-red-650/10 text-red-650 rounded-xl flex items-center justify-center shrink-0 border border-red-500/10">
                  <FaClock size={15} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Working Hours</h4>
                  <p className="text-xs sm:text-sm font-bold text-zinc-800 mt-1">
                    24 Hours Open (Prior Booking Req.)
                  </p>
                </div>
              </div>

            </div>

            {/* Direct Google Maps Direction Trigger Button */}
            <div className="pt-4">
              <a
                href="https://maps.google.com/?q=Shree%20parth%20tours%20and%20rentals%20Udaipur"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 bg-zinc-950 hover:bg-red-650 text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-red-600/10 transition-all duration-300 cursor-pointer"
              >
                <FaRoute size={14} className="animate-pulse" /> Get Directions on Maps
              </a>
            </div>

          </div>

          {/* Right Side: Map Embed */}
          <div className="lg:col-span-7 h-[350px] sm:h-[500px] rounded-3xl overflow-hidden border border-zinc-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border-zinc-100 relative group">
            <iframe
              title="Parth Rental Office Map Location"
              src="https://maps.google.com/maps?q=Shree%20parth%20tours%20and%20rentals%20Udaipur&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[10%] group-hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
