'use client';

import { motion } from 'framer-motion';
import TourPackageForm from '@/components/admin/TourPackageForm';

export default function AddTourPackage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div>
        <h1 className="text-2xl font-black text-white">Add New Tour Package</h1>
        <p className="text-zinc-400 text-sm mt-1">Create a new multi-day tour package with places to visit.</p>
      </div>

      <TourPackageForm />
    </motion.div>
  );
}
