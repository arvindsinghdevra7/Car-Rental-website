'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaCalendarAlt, FaUser, FaPhoneAlt } from 'react-icons/fa';

export default function InquiryForm({ tourTitle }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    passengers: '2'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const message = `Hello Parth Rental! I am interested in the *${tourTitle}*.
    
*Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Travel Date: ${formData.date}
Passengers: ${formData.passengers}

Could you please share the pricing and availability details?`;

    // Encode for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '919352335772'; // User's actual number found in previous steps
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:sticky lg:top-24">
      <h3 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-3">
        <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block"></span>
        Make an Inquiry!
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Input */}
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Full Name</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
              <FaUser />
            </span>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Phone Input */}
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Phone / Mobile No.</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
              <FaPhoneAlt />
            </span>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your phone number"
              className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Date Input */}
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Travel Date</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
              <FaCalendarAlt />
            </span>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Passengers Input */}
        <div>
          <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">No. of Passengers</label>
          <select
            name="passengers"
            value={formData.passengers}
            onChange={handleChange}
            className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 rounded-xl py-3 px-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all appearance-none"
          >
            <option value="1">1 Passenger</option>
            <option value="2">2 Passengers</option>
            <option value="3">3 Passengers</option>
            <option value="4">4 Passengers</option>
            <option value="5">5 Passengers</option>
            <option value="6+">6+ Passengers</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-green-500/20 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 mt-4"
        >
          <FaWhatsapp size={20} />
          Inquire on WhatsApp
        </button>
      </form>
    </div>
  );
}
