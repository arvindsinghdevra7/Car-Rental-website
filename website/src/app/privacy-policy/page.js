'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaShieldAlt, FaArrowLeft } from 'react-icons/fa';

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-950 pb-20">
      
      {/* Page Header */}
      <section 
        className="relative h-[35vh] sm:h-[50vh] flex items-center justify-center bg-zinc-950 text-white overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url('/hero-about.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Faint Red Glow Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[150px] bg-red-600/10 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10 pt-12 sm:pt-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-4xl font-extrabold tracking-tight"
          >
            Privacy Policy
          </motion.h1>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-12 space-y-8">
        
        {/* Back Link Button */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-red-600 hover:text-red-700 transition-colors uppercase tracking-wider"
          >
            <FaArrowLeft size={12} />
            Back to Home
          </Link>
        </motion.div>

        {/* Policy Body */}
        <motion.article 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="prose prose-zinc max-w-none text-zinc-655 text-sm sm:text-base leading-relaxed space-y-6"
        >
          <p>
            At <strong className="text-zinc-900">Parth Rental</strong>, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Parth Rental and how we use it.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">1. Information We Collect</h3>
          <p>
            If you make a query or use our vehicle booking form, we may ask you for personal details. This includes:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your name and contact phone number.</li>
            <li>Booking details such as target dates, times, and selected vehicle preferences.</li>
            <li>Identification documents (e.g. driving license and Aadhaar) submitted physically at the time of delivery.</li>
          </ul>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">2. How We Use Your Information</h3>
          <p>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Process and confirm your vehicle reservation query.</li>
            <li>Communicate with you regarding delivery coordinates or instant bookings.</li>
            <li>Maintain logs for security, insurance verification, and regional compliance.</li>
            <li>Understand and analyze how you interact with our travel blogs and website guides.</li>
          </ul>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">3. Security of Your Data</h3>
          <p>
            Your data is strictly confidential. We do not sell, distribute, or leak your personal contact numbers or document details to third-party marketing companies. Document verification is completed purely for legal and vehicle safety compliance.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">4. WhatsApp Redirection Privacy</h3>
          <p>
            When utilizing our floating WhatsApp feature to inquire about bookings, standard WhatsApp terms and privacy configurations apply. Communication logs inside WhatsApp are secure and managed according to standard end-to-end encryption protocols.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">5. Contact Us</h3>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at our office address or call our local support experts.
          </p>
        </motion.article>

      </div>
    </main>
  );
}
