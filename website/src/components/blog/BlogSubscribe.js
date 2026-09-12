'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';

export default function BlogSubscribe() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-[#f5f3ef] border-t border-zinc-200/50 relative overflow-hidden">
      {/* Background visual subtle circles */}
      <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-red-600/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-red-600/5 rounded-full blur-[70px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-zinc-200/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.02)] text-center space-y-6"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="subscribe-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 max-w-2xl mx-auto"
              >
                <div className="inline-flex items-center justify-center bg-red-50 text-red-600 p-3 sm:p-4 rounded-full mb-2">
                  <FaEnvelope size={24} />
                </div>
                
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">
                  Stay Updated with Rajasthan Tourism
                </h3>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                  Subscribe to our travel newsletter and get exclusive car/bike rental discount offers, local driving tips, and customized tour itineraries sent directly to your inbox.
                </p>

                {/* Subscription input form */}
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 pt-3 max-w-md mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    suppressHydrationWarning
                    className="w-full bg-zinc-50 border border-zinc-200 focus:border-red-600 rounded-xl px-4 py-3 text-sm focus:outline-none transition text-zinc-900"
                  />
                  <button
                    type="submit"
                    suppressHydrationWarning
                    className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-md hover:shadow-red-600/10 transition-all duration-300 text-sm cursor-pointer whitespace-nowrap"
                  >
                    Subscribe Now
                  </button>
                </form>

                <p className="text-[10px] sm:text-xs text-zinc-400">
                  No spam guarantee. Unsubscribe at any time with a single click.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="success-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-6 sm:py-8 space-y-4 max-w-md mx-auto"
              >
                <div className="inline-flex items-center justify-center text-emerald-500 mb-2 animate-bounce">
                  <FaCheckCircle size={48} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900">
                  Successfully Subscribed!
                </h3>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                  Thank you! You have joined our list. We will send you exclusive discounts and Udaipur travel updates shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-zinc-700 font-semibold px-5 py-2 rounded-lg text-xs transition mt-2 cursor-pointer"
                >
                  Reset Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
