'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TourPackageForm from '@/components/admin/TourPackageForm';
import { useParams } from 'next/navigation';

export default function EditTourPackage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages/id/${id}`, {
          cache: 'no-store',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setInitialData(data);
        } else {
          alert('Failed to fetch tour package');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchPackage();
  }, [id]);

  if (loading) {
    return <div className="text-zinc-400 text-center py-20">Loading package data...</div>;
  }

  if (!initialData) {
    return <div className="text-red-500 text-center py-20">Tour Package not found</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div>
        <h1 className="text-2xl font-black text-white">Edit Tour Package</h1>
        <p className="text-zinc-400 text-sm mt-1">Update details for {initialData.title}</p>
      </div>

      <TourPackageForm initialData={initialData} isEdit={true} />
    </motion.div>
  );
}
