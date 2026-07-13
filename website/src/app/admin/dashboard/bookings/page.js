'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCalendarCheck,
  FaCheck,
  FaTimes,
  FaClock,
  FaFilter,
  FaPhoneAlt,
  FaCalendarAlt,
  FaUser
} from 'react-icons/fa';

export default function BookingsManagerPage() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('All'); // 'All', 'pending', 'confirmed', 'cancelled'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [isLive, setIsLive] = useState(false);

  // Fetch all bookings from backend
  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error('Failed to fetch bookings list');
      }

      const data = await res.json();
      // Sort bookings by creation date descending
      const sorted = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBookings(sorted);
      setIsLive(true);
      setError('');
    } catch (err) {
      console.warn('Backend offline, loading mock queries for UI demonstration...');
      // Fallback Mock data for visual test
      setBookings([
        {
          _id: 'mock1',
          customerName: 'Aman Sharma',
          customerPhone: '+91 8619221676',
          startDate: new Date(),
          endDate: new Date(Date.now() + 86400000 * 2),
          totalPrice: 9000,
          status: 'confirmed',
          car: { brand: 'Mahindra', model: 'Thar' }
        },
        {
          _id: 'mock2',
          customerName: 'Vikram Singh',
          customerPhone: '+91 88776 65544',
          startDate: new Date(),
          endDate: new Date(Date.now() + 86400000),
          totalPrice: 2200,
          status: 'pending',
          car: { brand: 'Hyundai', model: 'Creta' }
        },
        {
          _id: 'mock3',
          customerName: 'Rahul Verma',
          customerPhone: '+91 99887 76655',
          startDate: new Date(Date.now() + 86400000),
          endDate: new Date(Date.now() + 86400000 * 2),
          totalPrice: 700,
          status: 'pending',
          car: { brand: 'Royal Enfield', model: 'Bullet 350' }
        },
        {
          _id: 'mock4',
          customerName: 'Priya Joshi',
          customerPhone: '+91 77665 54433',
          startDate: new Date(),
          endDate: new Date(Date.now() + 86400000 * 3),
          totalPrice: 4500,
          status: 'cancelled',
          car: { brand: 'Maruti Suzuki', model: 'Swift' }
        }
      ]);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Update status (Confirm or Cancel)
  const handleUpdateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      // Update state locally first for instant snappy response if offline mock
      if (!isLive) {
        setBookings(prev =>
          prev.map(b => b._id === id ? { ...b, status: newStatus } : b)
        );
        return;
      }

      const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) {
        throw new Error('Failed to update booking status');
      }

      // Re-fetch bookings on successful updates
      await fetchBookings();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Filter Logic
  const filteredBookings = bookings.filter((b) => {
    if (filter === 'All') return true;
    return b.status === filter;
  });

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading reservation list...</p>
      </div>
    );
  }

  const filterOptions = [
    { label: 'All Queries', value: 'All' },
    { label: 'Pending', value: 'pending' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  return (
    <div className="space-y-5">

      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FaCalendarCheck className="text-red-500" />
            Bookings Manager
          </h1>
          <p className="text-zinc-500 text-xs font-medium mt-0.5">
            Review client reservations queries, approve requests, or cancel entries.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${isLive
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
          }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
          {isLive ? 'Live DB Synced' : 'Offline / Demo Mode'}
        </div>
      </div>

      {/* Filter Tabs Container */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 pb-3">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all duration-200 cursor-pointer ${filter === opt.value
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/10'
                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800/60'
              }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Bookings Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredBookings.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-10 text-center text-zinc-500"
            >
              No bookings found matching selected filters status.
            </motion.div>
          ) : (
            filteredBookings.map((b) => (
              <motion.div
                key={b._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 border border-zinc-850 rounded-xl p-4 shadow-xl flex flex-col justify-between gap-4 relative hover:border-zinc-800 transition-colors"
              >

                {/* Header Block: Customer name, price, status badge */}
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                      <FaUser /> Customer Request
                    </span>
                  <h3 className="text-sm font-black text-white truncate">{b.customerName}</h3>
                  </div>

                  <div className="text-right shrink-0 space-y-1">
                    <span className="text-sm font-black text-white block">₹{(b.totalPrice || 0).toLocaleString('en-IN')}</span>
                    <div className="flex gap-1 justify-end flex-wrap">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${b.status === 'confirmed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : b.status === 'cancelled'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}>
                        {b.status === 'confirmed' ? 'Confirmed' : b.status === 'cancelled' ? 'Cancelled' : 'Pending'}
                      </span>
                      {b.bookingType === 'with-driver' && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border bg-blue-500/10 text-blue-400 border-blue-500/20">
                          👨‍✈️ Driver
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Details Section: Phone, dates, vehicle info */}
                <div className="space-y-2.5 bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/40 text-xs text-zinc-300">
                  <div className="flex items-center gap-2.5">
                    <FaPhoneAlt className="text-zinc-500 text-xs" />
                    <span>Phone: <strong className="text-white font-extrabold">{b.customerPhone}</strong></span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <FaCalendarAlt className="text-zinc-500 text-xs" />
                    <span>Duration: <strong className="text-white font-extrabold">
                      {new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      {' - '}
                      {new Date(b.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </strong></span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <FaClock className="text-zinc-500 text-xs shrink-0" />
                    <span>Vehicle: <strong className="text-red-500 font-extrabold">{b.car ? `${b.car.brand} ${b.car.model}` : 'Generic Vehicle'}</strong></span>
                  </div>

                  {b.bookingType === 'with-driver' && (
                    <div className="flex items-center gap-2.5">
                      <span className="text-zinc-500 text-xs">👨‍✈️</span>
                      <span>Driver: <strong className="text-blue-400 font-extrabold">Requested (+₹500/day included)</strong></span>
                    </div>
                  )}
                </div>

                {/* Bottom Actions Area (Only shown when status is 'pending') */}
                {b.status === 'pending' && (
                  <div className="flex gap-3 mt-1.5">
                    <button
                      onClick={() => handleUpdateStatus(b._id, 'confirmed')}
                      disabled={updatingId === b._id}
                      className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <FaCheck size={10} />
                      Confirm Book
                    </button>

                    <button
                      onClick={() => handleUpdateStatus(b._id, 'cancelled')}
                      disabled={updatingId === b._id}
                      className="flex-grow bg-zinc-950 border border-zinc-800 hover:border-red-600/40 text-zinc-400 hover:text-red-500 font-extrabold py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <FaTimes size={10} />
                      Cancel Request
                    </button>
                  </div>
                )}

              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
