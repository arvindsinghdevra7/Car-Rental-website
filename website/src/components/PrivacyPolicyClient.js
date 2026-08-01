'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FaArrowLeft, FaShieldAlt, FaUserLock, FaMapMarkerAlt, FaFileContract } from 'react-icons/fa';

export default function PrivacyPolicyClient() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-950 pb-24">
      
      {/* Page Header */}
      <section 
        className="relative h-[50vh] sm:h-[60vh] w-full bg-zinc-950 text-white overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url('/privacy-bg.webp')",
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
            Privacy Policy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-300 font-medium tracking-wide max-w-xl mx-auto"
          >
            Your trust is our priority. Learn how we handle and protect your personal information at Parth Rental.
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
            At <strong className="text-zinc-900">Parth Car Rental</strong>, accessible from <a href="https://parthcarrental.com" className="text-red-600 hover:underline">parthcarrental.com</a>, one of our main priorities is the privacy of our visitors and customers. This Privacy Policy document contains types of information that is collected and recorded by Parth Rental and how we use it. If you have additional questions, please do not hesitate to contact us.
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                  <FaUserLock size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">1. Information We Collect</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                To provide you with a safe and secure rental experience, we collect the following personal and legal information:
              </p>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-red-500">
                <li><strong className="text-zinc-800">Personal Details:</strong> Your full name, email address, and active phone number.</li>
                <li><strong className="text-zinc-800">Legal Documents:</strong> Original Aadhaar Card and valid Driving License are physically verified and recorded at the time of vehicle delivery.</li>
                <li><strong className="text-zinc-800">Booking Data:</strong> Your selected travel dates, times, pickup location, and chosen vehicle.</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <FaFileContract size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">2. How We Use Your Data</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                The information we collect is strictly used to process your rentals and maintain legal compliance. We use it to:
              </p>
              <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-2 marker:text-blue-500">
                <li>Confirm and process your vehicle reservation query.</li>
                <li>Verify your identity and driving eligibility as per RTO rules.</li>
                <li>Contact you regarding pickup/drop-off coordination or emergency updates.</li>
                <li>Maintain mandatory security logs required by local traffic and law enforcement authorities.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <FaMapMarkerAlt size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">3. GPS Tracking & Telematics</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                For the safety of our customers and the security of our fleet, some of our vehicles may be equipped with GPS tracking systems. 
              </p>
              <p className="text-zinc-600 text-sm leading-relaxed">
                This location data is monitored <strong className="text-zinc-800">only in case of emergencies, suspected theft, or policy violations</strong> (such as taking the vehicle outside permitted state borders without prior permission). We respect your privacy and do not actively monitor your live route otherwise.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                  <FaShieldAlt size={18} />
                </div>
                <h3 className="text-xl font-extrabold text-zinc-900">4. Data Security & Sharing</h3>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed">
                We take data protection very seriously. <strong className="text-zinc-800">We do not sell, distribute, or lease your personal information to third-party marketing companies.</strong>
              </p>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Your submitted documents are stored securely. We will only share your information with third parties (such as the Police or Insurance agencies) if it is legally required due to an accident, theft, or traffic violation during your rental period.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-100">
            <h3 className="text-xl font-extrabold text-zinc-900 mb-4">5. Updates & Contact</h3>
            <p className="text-zinc-600 text-sm leading-relaxed mb-4">
              We may update our Privacy Policy from time to time. Any changes will be posted on this page. If you have any questions or concerns regarding our data practices, please contact our support team.
            </p>
            <p className="text-sm font-semibold text-zinc-900">
              Last Updated: July 2026
            </p>
          </div>

        </motion.article>
      </div>
    </main>
  );
}
