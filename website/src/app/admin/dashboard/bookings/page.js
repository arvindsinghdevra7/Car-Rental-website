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
  FaUser,
  FaTrash,
  FaWhatsapp
} from 'react-icons/fa';

export default function BookingsManagerPage() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('All'); // 'All', 'pending', 'confirmed', 'cancelled'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [isLive, setIsLive] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Fetch all bookings from backend
  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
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
      console.error('Error fetching bookings:', err);
      setError('Could not connect to the booking database server.');
      setBookings([]);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    const storedUser = localStorage.getItem('admin');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  // Update status (Confirm or Cancel)
  const handleUpdateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${id}`, {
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

  // Delete booking (admin only)
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this booking permanently?')) return;
    
    setUpdatingId(id);
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error('Failed to delete booking');
      }

      await fetchBookings();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // WhatsApp Message Link Generator
  const getWhatsAppLink = (booking) => {
    let phone = booking.customerPhone.replace(/\D/g, ''); // remove non-digits
    if (phone.length === 10) {
      phone = '91' + phone;
    }
    const vehicleName = booking.car ? `${booking.car.brand} ${booking.car.model}` : 'vehicle';
    const message = `Hi ${booking.customerName}, Parth Rental me booking request ke liye shukriya! Apni ${vehicleName} ki delivery ke liye please apna location aur original documents share karein.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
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

      {/* Bookings Table List */}
      <div className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider text-[9px] bg-zinc-950/40">
                <th className="py-3 px-4">Customer Details</th>
                <th className="py-3 px-4">Vehicle Model</th>
                <th className="py-3 px-4">Duration & Slot</th>
                <th className="py-3 px-4">Booking Type</th>
                <th className="py-3 px-4">Total Price</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-semibold text-zinc-300">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-zinc-500">
                    No bookings found matching selected filters status.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b._id} className="hover:bg-zinc-800/20 transition-colors">
                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <span className="text-white font-bold block">{b.customerName}</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">{b.customerPhone}</span>
                      <a
                        href={getWhatsAppLink(b)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-2 text-[10px] text-emerald-500 hover:text-emerald-400 font-extrabold transition-colors cursor-pointer w-fit"
                        title="Send WhatsApp Request Message"
                      >
                        <FaWhatsapp size={12} className="text-emerald-500" /> Chat on WhatsApp
                      </a>
                    </td>

                    {/* Vehicle */}
                    <td className="py-3.5 px-4">
                      {b.car ? (
                        <>
                          <span className="text-red-500 font-bold block">{b.car.brand} {b.car.model}</span>
                          <span className="text-[9px] text-zinc-500 block uppercase mt-0.5 tracking-wider">{b.car.category}</span>
                        </>
                      ) : (
                        <span className="text-zinc-500 italic">Generic Vehicle</span>
                      )}
                    </td>

                    {/* Duration / Slot */}
                    <td className="py-3.5 px-4">
                      <span className="text-white font-extrabold block">
                        {b.bookingDuration === '12h' ? '⏱️ 12 Hours' : b.bookingDuration === '24h' ? '📅 24 Hours' : '🗓️ Multi-Day'}
                      </span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">
                        {new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        {(!b.bookingDuration || b.bookingDuration === 'custom') && ' - '}
                        {(!b.bookingDuration || b.bookingDuration === 'custom') && new Date(b.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        {b.pickupTime && ` @ ${b.pickupTime}`}
                      </span>
                    </td>

                    {/* Booking Type */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col gap-1.5 items-start">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase border ${
                          b.bookingType === 'with-driver'
                            ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                            : 'bg-zinc-800 text-zinc-400 border-zinc-700/50'
                        }`}>
                          {b.bookingType === 'with-driver' ? '👨‍✈️ Driver Included' : '🚘 Self Drive'}
                        </span>

                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase border ${
                          b.deliveryOption === 'delivery'
                            ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                            : 'bg-zinc-800 text-zinc-400 border-zinc-700/50'
                        }`} title={b.deliveryOption === 'delivery' ? b.deliveryAddress : 'Pickup from Office'}>
                          {b.deliveryOption === 'delivery' ? '📍 Home Delivery' : '🏢 Office Pickup'}
                        </span>
                        
                        {b.deliveryOption === 'delivery' && b.deliveryAddress && (
                          <span className="text-[9px] text-zinc-400 leading-tight line-clamp-2 max-w-[140px]" title={b.deliveryAddress}>
                            {b.deliveryAddress}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Total Price */}
                    <td className="py-3.5 px-4 font-black text-white text-xs">
                      ₹{(b.totalPrice || 0).toLocaleString('en-IN')}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                        b.status === 'confirmed'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : b.status === 'cancelled'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {b.status === 'confirmed' ? 'Confirmed' : b.status === 'cancelled' ? 'Cancelled' : 'Pending'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex gap-2 justify-end items-center">
                        {b.status === 'pending' ? (
                          <>
                            <button
                              onClick={() => handleUpdateStatus(b._id, 'confirmed')}
                              disabled={updatingId === b._id}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-1 px-2.5 rounded-lg text-[10px] transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            >
                              <FaCheck size={8} /> Confirm
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(b._id, 'cancelled')}
                              disabled={updatingId === b._id}
                              className="bg-zinc-800 border border-zinc-850 hover:border-red-650/40 text-zinc-400 hover:text-red-500 font-extrabold py-1 px-2 rounded-lg text-[10px] transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <FaTimes size={8} /> Reject
                            </button>
                          </>
                        ) : (
                          <span className="text-[10px] text-zinc-500 italic font-medium mr-1">Processed</span>
                        )}
                        {currentUser?.adminType !== 'sub' && (
                          <button
                            onClick={() => handleDelete(b._id)}
                            disabled={updatingId === b._id}
                            className="bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-500 p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                            title="Delete Permanently"
                          >
                            <FaTrash size={10} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
