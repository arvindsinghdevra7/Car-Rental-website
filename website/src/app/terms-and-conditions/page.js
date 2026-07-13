'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaFileSignature, FaArrowLeft } from 'react-icons/fa';

export default function TermsAndConditionsPage() {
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
            Terms & Conditions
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

        {/* Terms Body */}
        <motion.article 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="prose prose-zinc max-w-none text-zinc-650 text-sm sm:text-base leading-relaxed space-y-6"
        >
          <p>
            Welcome to <strong className="text-zinc-900">Parth Rental</strong>. By booking and renting vehicles (cars, SUVs, scooters, or bikes) from us, you agree to comply with and be bound by the following terms and conditions. Please read these terms carefully.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">1. Document Verification Requirements</h3>
          <p>
            To pick up a rented vehicle (Self-Drive mode), the customer must provide:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Original and valid Driving License (LMV class for cars, Class-A/M for two-wheelers). Learner licenses are strictly rejected.</li>
            <li>Original Aadhaar Card or Passport for identification matching.</li>
            <li>Photos or digital copies of documents will not be accepted as standalone proof.</li>
          </ul>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">2. Age Limit</h3>
          <p>
            The driver must be at least <strong className="text-zinc-900">21 years of age</strong> for car rentals, and at least <strong className="text-zinc-900">18 years of age</strong> for two-wheeler rentals.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">3. Refundable Security Deposit</h3>
          <p>
            A security deposit is required at the time of vehicle hand-over. 
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>The deposit amount varies based on the vehicle class (SUV, Hatchback, or Bike category).</li>
            <li>This deposit is fully refundable at vehicle drop-off, subject to inspection confirming no external damages or major mechanical faults caused by misuse.</li>
          </ul>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">4. Fuel Policy (Same-to-Same)</h3>
          <p>
            Vehicles are delivered with a specific fuel level. The renter must return the vehicle with the exact same fuel level. If returned with less fuel, local refueling charges will be calculated and deducted from the security deposit.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">5. Speed Limit & Violations</h3>
          <p>
            For safety compliance, cars have a maximum recommended speed limit of <strong className="text-zinc-900">100 km/h</strong>. Continuous overspeeding violations may trigger penalties or immediate cancellation of the rental agreement. Local state border entry fees, toll taxes, and traffic fines are the sole responsibility of the renter.
          </p>

          <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 pt-4">6. Cancellation & Refunds</h3>
          <p>
            Cancellations made 24 hours prior to the scheduled pickup time attract zero cancellation fees. Last-minute cancellations are subject to standard deduction criteria based on rental duration.
          </p>
        </motion.article>

      </div>
    </main>
  );
}
