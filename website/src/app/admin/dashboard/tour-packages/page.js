'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { FaPlus, FaEdit, FaTrash, FaSuitcaseRolling } from 'react-icons/fa';

export default function AdminTourPackages() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setPackages(data);
      } else {
        alert('Failed to fetch tour packages');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    } finally {
      setLoading(false);
    }
  };

  const deletePackage = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete ${title}?`)) return;

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages/id/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        alert('Tour Package deleted successfully');
        fetchPackages();
      } else {
        alert('Failed to delete package');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-zinc-400">
        Loading tour packages...
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-red-500/10 rounded-2xl text-red-500">
            <FaSuitcaseRolling size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Tour Packages</h1>
            <p className="text-zinc-400 text-sm">Manage multi-day tours and custom packages</p>
          </div>
        </div>
        <Link
          href="/admin/dashboard/tour-packages/add"
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-red-600/20"
        >
          <FaPlus size={14} /> Add New Package
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map(pkg => (
          <div key={pkg._id} className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 flex flex-col group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={pkg.heroImage}
                alt={pkg.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{pkg.title}</h3>
              <p className="text-sm text-zinc-400 line-clamp-2 mb-4 flex-grow">{pkg.shortDescription}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-bold text-red-500 bg-red-500/10 px-3 py-1 rounded-full">
                  {pkg.places?.length || 0} Places
                </span>
                <div className="flex gap-2">
                  <Link
                    href={`/admin/dashboard/tour-packages/edit/${pkg._id}`}
                    className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-colors"
                    title="Edit Package"
                  >
                    <FaEdit />
                  </Link>
                  <button
                    onClick={() => deletePackage(pkg._id, pkg.title)}
                    className="p-2.5 bg-red-500/10 hover:bg-red-600 hover:text-white text-red-500 rounded-xl transition-colors"
                    title="Delete Package"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
