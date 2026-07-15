'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const FAQ_ITEMS = [
  {
    question: 'What documents do I need to rent a car or scooter?',
    answer: 'You need a valid original Driving License (DL) and an original Government ID (Aadhaar Card, Passport, or Voter ID). We will verify the original documents at the time of vehicle pickup.'
  },
  {
    question: 'How does the security deposit work?',
    answer: 'A fully refundable security deposit is collected at the time of delivery (starting from ₹3,000 depending on the vehicle category). The deposit is instantly refunded to your bank account or UPI when you return the vehicle in its original condition.'
  },
  {
    question: 'Are there any kilometer limits?',
    answer: 'We offer flexible packages. Most of our standard rentals come with a daily kilometer limit. If you exceed the allowed kilometers, a nominal extra per-kilometer charge will be applied based on the car model. We also offer unlimited kilometer packages upon request.'
  },
  {
    question: 'Is fuel included in the rental price?',
    answer: 'No, fuel is not included. The vehicle will be delivered with a specific fuel level (which will be noted during pickup). You are expected to return the vehicle with the exact same level of fuel.'
  },
  {
    question: 'Can I take the vehicle outside Udaipur or Rajasthan?',
    answer: 'Yes, you can take our cars out of Udaipur for outstation trips. However, crossing state borders requires you to pay state entry taxes and tolls at the border, which are the responsibility of the renter. Please inform us of your route during booking.'
  },
  {
    question: 'Do you offer cars with a driver (Chauffeur service)?',
    answer: 'Yes, we provide premium chauffeur-driven services. Our drivers are highly experienced, professional, and very familiar with all the tourist routes, hotels, and hidden gems in and around Rajasthan.'
  },
  {
    question: 'What is your cancellation and refund policy?',
    answer: 'Cancellations made 24 hours before the scheduled trip are eligible for a full refund. Cancellations made within 24 hours of the pickup time may incur a small cancellation fee. Please contact our support team immediately if you need to change your plans.'
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-20 bg-[#f5f3ef] text-zinc-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3">
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">FAQS</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Frequently Asked Questions</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="bg-white border border-zinc-200/80 rounded-xl overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.01)] transition-all duration-300"
              >
                {/* Header/Question Trigger */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center px-5 sm:px-6 py-4.5 text-left text-zinc-800 hover:text-red-600 font-bold transition-colors cursor-pointer text-sm sm:text-base gap-4"
                >
                  <span>{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-zinc-400"
                  >
                    <FaChevronDown size={14} />
                  </motion.span>
                </button>

                {/* Animated Answer Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-zinc-500 text-xs sm:text-sm border-t border-zinc-50/80 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
