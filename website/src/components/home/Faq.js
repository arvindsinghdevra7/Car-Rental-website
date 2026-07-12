'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const FAQ_ITEMS = [
  {
    question: 'What documents are required to rent a car?',
    answer: 'A valid Driving License (DL) and a Government ID (Aadhaar Card, Passport, or Voter ID) are required to book and pick up the vehicle.'
  },
  {
    question: 'Is there a security deposit?',
    answer: 'Yes, a fully refundable security deposit starting from ₹3,000 is collected at the time of vehicle delivery. It is returned immediately upon car return after checking for any damages.'
  },
  {
    question: 'Can I request a booking extension?',
    answer: 'Absolutely! You can extend your rental duration by contacting our support team at least 4 hours prior to your scheduled return time. Extension is subject to vehicle availability.'
  },
  {
    question: 'Is fuel included in the rental price?',
    answer: 'No, fuel is not included in the base rental price. We deliver the vehicle with a certain level of fuel, and we request that you return the car with the same fuel level.'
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
