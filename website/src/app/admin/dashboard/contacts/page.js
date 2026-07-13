'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaEnvelope,
  FaCheck,
  FaTrash,
  FaPhoneAlt,
  FaClock,
  FaEnvelopeOpen,
  FaUser,
  FaRegEnvelopeOpen
} from 'react-icons/fa';

export default function ContactQueriesPage() {
  const [queries, setQueries] = useState([]);
  const [filter, setFilter] = useState('All'); // 'All', 'unread', 'read', 'replied'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [isLive, setIsLive] = useState(false);

  // Fetch all queries from backend
  const fetchQueries = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch('http://localhost:5000/api/contacts', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error('Failed to fetch contact queries');
      }

      const data = await res.json();
      setQueries(data);
      setIsLive(true);
      setError('');
    } catch (err) {
      console.warn('Backend offline, loading mock queries for UI demonstration...');
      // Fallback Mock data for visual test
      setQueries([
        {
          _id: 'mock1',
          name: 'Rajesh Mehta',
          phone: '+91 9876543210',
          email: 'rajesh@gmail.com',
          message: 'I want to book Thar 4x4 self-drive for my wedding trip starting next week. Please share availability.',
          status: 'unread',
          createdAt: new Date().toISOString()
        },
        {
          _id: 'mock2',
          name: 'Nisha Sharma',
          phone: '+91 8765432109',
          email: 'nisha.sharma@outlook.com',
          message: 'Do you offer airport pick and drop service for car rentals? Our flight lands at 4:00 PM.',
          status: 'read',
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
        },
        {
          _id: 'mock3',
          name: 'Devendra Singh',
          phone: '+91 7654321098',
          email: 'dev.singh@yahoo.com',
          message: 'Looking for a royal heritage wedding car. Do you have vintage cars or only luxury SUVs?',
          status: 'replied',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        }
      ]);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  // Update status (e.g. mark as read/replied)
  const handleUpdateStatus = async (id, newStatus) => {
    if (id.startsWith('mock')) {
      // Mock update local state
      setQueries(prev =>
        prev.map(q => q._id === id ? { ...q, status: newStatus } : q)
      );
      return;
    }

    setUpdatingId(id);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/contacts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (res.ok) {
        const updated = await res.json();
        setQueries(prev => prev.map(q => q._id === id ? updated : q));
      } else {
        alert('Failed to update status');
      }
    } catch (err) {
      console.error(err);
      alert('Error updating status');
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete query
  const handleDeleteQuery = async (id) => {
    if (!confirm('Are you sure you want to delete this message query?')) return;

    if (id.startsWith('mock')) {
      setQueries(prev => prev.filter(q => q._id !== id));
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/contacts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        setQueries(prev => prev.filter(q => q._id !== id));
      } else {
        alert('Failed to delete query');
      }
    } catch (err) {
      console.error(err);
      alert('Error deleting query');
    }
  };

  // Filter queries
  const filteredQueries = queries.filter((q) => {
    if (filter === 'All') return true;
    return q.status === filter;
  });

  const filterOptions = [
    { label: 'All Messages', value: 'All' },
    { label: 'Unread', value: 'unread' },
    { label: 'Read', value: 'read' },
    { label: 'Replied', value: 'replied' }
  ];

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading queries...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FaEnvelope className="text-red-500" />
            Contact Messages
          </h1>
          <p className="text-zinc-500 text-xs font-medium mt-0.5">
            Review client contact requests and messages from the contact page.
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

      {/* Filters */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 pb-3">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all duration-200 cursor-pointer ${filter === opt.value
              ? 'bg-red-600 text-white shadow-lg'
              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800/60'
              }`}
          >
            {opt.label} ({queries.filter(q => opt.value === 'All' ? true : q.status === opt.value).length})
          </button>
        ))}
      </div>

      {/* Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <AnimatePresence mode="popLayout">
          {filteredQueries.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full bg-zinc-900/50 border border-zinc-800 rounded-xl p-10 text-center text-zinc-500"
            >
              No contact messages found.
            </motion.div>
          ) : (
            filteredQueries.map((q) => (
              <motion.div
                key={q._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`bg-zinc-900 border ${q.status === 'unread' ? 'border-red-600/30 bg-red-600/[0.01]' : 'border-zinc-850'} rounded-xl p-4 shadow-xl flex flex-col justify-between gap-4 relative hover:border-zinc-800 transition-colors`}
              >
                {/* Unread indicator */}
                {q.status === 'unread' && (
                  <span className="absolute top-4 right-4 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                )}

                {/* Header */}
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold flex items-center gap-1">
                      <FaUser /> Message Query
                    </span>
                    <h3 className="text-sm font-black text-white truncate">{q.name}</h3>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${q.status === 'replied'
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      : q.status === 'read'
                        ? 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                      }`}>
                      {q.status}
                    </span>
                  </div>
                </div>

                {/* Message Body */}
                <div className="bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/40 text-xs text-zinc-300 leading-relaxed font-semibold italic">
                  "{q.message}"
                </div>

                {/* Details / Footer Info */}
                <div className="space-y-2 text-xs text-zinc-400 border-t border-zinc-800/40 pt-3">
                  <div className="flex items-center gap-2">
                    <FaPhoneAlt className="text-zinc-500 text-[10px]" />
                    <span>Phone: <strong className="text-white font-bold">{q.phone}</strong></span>
                  </div>
                  {q.email && (
                    <div className="flex items-center gap-2">
                      <FaEnvelope className="text-zinc-500 text-[10px]" />
                      <span>Email: <strong className="text-white font-bold">{q.email}</strong></span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-[10px]">
                    <FaClock className="text-zinc-500 text-[10px]" />
                    <span>Submitted: {new Date(q.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-1">
                  {q.status === 'unread' && (
                    <button
                      onClick={() => handleUpdateStatus(q._id, 'read')}
                      disabled={updatingId === q._id}
                      className="flex-grow bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <FaEnvelopeOpen size={10} /> Mark Read
                    </button>
                  )}
                  {q.status !== 'replied' && (
                    <button
                      onClick={() => handleUpdateStatus(q._id, 'replied')}
                      disabled={updatingId === q._id}
                      className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <FaCheck size={10} /> Replied
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteQuery(q._id)}
                    className="px-3 bg-zinc-950 border border-zinc-800 hover:border-red-600/40 text-zinc-400 hover:text-red-500 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <FaTrash size={10} />
                  </button>
                </div>

              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
