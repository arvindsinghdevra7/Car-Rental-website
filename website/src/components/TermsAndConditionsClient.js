'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft, FaIdCard, FaGasPump, FaExclamationTriangle, FaMoneyBillWave, FaClock } from 'react-icons/fa';

export default function TermsAndConditionsClient() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-950 pb-24">
      
      {/* Page Header */}
      <section 
        className="relative h-[50vh] sm:h-[60vh] w-full bg-zinc-950 text-white overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url('/terms-bg.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-red-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10 h-full flex flex-col justify-center pt-28">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl font-black tracking-tight mb-4"
          >
            Terms & Conditions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-300 font-medium tracking-wide max-w-xl mx-auto"
          >
            Please read these rental rules carefully. By renting a vehicle from Parth Rental, you agree to comply with the following conditions.
          </motion.p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 relative z-20">
        
        {/* Back Link Button below hero image */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white shadow-sm border border-zinc-200 text-xs sm:text-sm font-extrabold text-red-650 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-all rounded-full uppercase tracking-wider"
          >
            <FaArrowLeft size={12} />
            Back to Home
          </Link>
        </motion.div>

        {/* Policy Body inside a beautiful Card */}
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-zinc-100 p-8 sm:p-12"
        >
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-10">
            Welcome to <strong className="text-zinc-900">Parth Rental</strong>. By booking and renting vehicles (cars, SUVs, scooters, or bikes) from us, you enter into a binding agreement. These terms are designed to ensure a smooth, transparent, and safe experience for both you (the renter) and our business.
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <FaIdCard size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">1. Eligibility & Documents</h3>
              </div>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-blue-500">
                <li><strong className="text-zinc-800">Age Limit:</strong> The driver must be at least 21 years of age for car rentals, and 18 years for two-wheelers.</li>
                <li><strong className="text-zinc-800">Driving License:</strong> An Original & Valid Driving License must be shown at pickup. Learner licenses are strictly prohibited.</li>
                <li><strong className="text-zinc-800">ID Proof:</strong> Original Aadhaar Card (or Passport for foreigners) is mandatory. Photos or digital copies in phones are not accepted as standalone proof.</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <FaMoneyBillWave size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">2. Security Deposit</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                A refundable security deposit is required before handing over the vehicle keys. 
              </p>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-emerald-500">
                <li>Deposit amounts vary between ₹1000 - ₹5000 based on the selected vehicle class.</li>
                <li>It is fully refundable at the time of drop-off, provided there are no scratches, dents, or traffic challans issued during your rental period.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                  <FaGasPump size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">3. Fuel Policy</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                We operate on a strict <strong className="text-zinc-800">Same-to-Same</strong> fuel policy.
              </p>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-amber-500">
                <li>The vehicle is delivered with a specific fuel level marked in your contract.</li>
                <li>You must return the vehicle with the exact same fuel level. If returned with less fuel, the difference amount will be deducted directly from your security deposit. No refunds are given for extra fuel.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <FaExclamationTriangle size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">4. Damages, Accidents & Fines</h3>
              </div>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-red-500">
                <li><strong className="text-zinc-800">Minor Damages:</strong> Repair costs for scratches, dents, or tyre punctures will be deducted from your deposit.</li>
                <li><strong className="text-zinc-800">Major Accidents:</strong> The renter is liable to pay for the garage repair cost up to the insurance deductible limit.</li>
                <li><strong className="text-zinc-800">Traffic Fines (Challans):</strong> Any speeding tickets, parking fines, or toll violations incurred during the rental time are 100% the renter's responsibility.</li>
              </ul>
            </div>
            
            {/* Section 5 */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                  <FaClock size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">5. Late Return Policy & Speed Limits</h3>
              </div>
              <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-100">
                <p className="text-zinc-600 text-sm leading-relaxed mb-2">
                  <strong className="text-zinc-800">Late Fees:</strong> We understand slight delays, but returning the vehicle significantly late disrupts bookings for other customers. A penalty of ₹200 to ₹500 per hour will be charged for unnotified late returns. If it exceeds 4 hours, a full day's rent will be charged.
                </p>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  <strong className="text-zinc-800">Speed Limits:</strong> For your safety, cars have a recommended limit of 100 km/h. Severe overspeeding, rash driving, or taking the vehicle to restricted off-road tracks may result in immediate cancellation of the trip without any refund.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-zinc-100">
            <h3 className="text-xl font-extrabold text-zinc-900 mb-4">6. Need Clarification?</h3>
            <p className="text-zinc-600 text-sm leading-relaxed mb-4">
              If you have any doubts regarding our rental policies or security deposits, please ask our executive at the time of picking up the vehicle. We are always happy to help!
            </p>
            <p className="text-sm font-semibold text-zinc-900">
              Effective Date: July 2026
            </p>
          </div>

        </motion.article>
      </div>
    </main>
  );
}
