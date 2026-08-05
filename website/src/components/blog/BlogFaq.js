'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

export default function BlogFaq({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mt-16 pt-12 border-t border-zinc-200" itemScope itemType="https://schema.org/FAQPage">
      <div className="text-center mb-10 space-y-3">
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
          Frequently Asked Questions
        </h3>
        <div className="w-12 h-[3px] bg-red-600 mx-auto rounded-full"></div>
      </div>

      <div className="space-y-4 max-w-3xl mx-auto">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen
                  ? 'border-red-600/30 bg-white shadow-xl shadow-red-600/5'
                  : 'border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-md'
              }`}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-none"
              >
                <span itemProp="name" className="font-bold text-zinc-900 pr-6 text-sm sm:text-base leading-tight">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    isOpen ? 'bg-red-600 text-white' : 'bg-[#f5f3ef] text-zinc-500'
                  }`}
                >
                  <FaChevronDown size={12} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                      <div className="w-full h-[1px] bg-zinc-100 mb-4"></div>
                      <p itemProp="text" className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
