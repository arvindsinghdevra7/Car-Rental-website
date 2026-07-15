'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaStar, FaTimes, FaSpinner, FaEye, FaEyeSlash } from 'react-icons/fa';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    carRented: '',
    rating: 5,
    text: '',
    isActive: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Notification state
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch reviews');
      const data = await res.json();
      setReviews(data);
    } catch (err) {
      console.error(err);
      setError('Could not load reviews.');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const openModalForNew = () => {
    setEditingReview(null);
    setFormData({ name: '', role: '', carRented: '', rating: 5, text: '', isActive: true });
    setShowModal(true);
  };

  const openModalForEdit = (review) => {
    setEditingReview(review);
    setFormData({
      name: review.name,
      role: review.role,
      carRented: review.carRented,
      rating: review.rating,
      text: review.text,
      isActive: review.isActive
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem('token');
    
    try {
      let res;
      if (editingReview) {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews/${editingReview._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(formData)
        });
      } else {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(formData)
        });
      }

      if (!res.ok) throw new Error('Failed to save review');
      
      showNotification(editingReview ? 'Review updated!' : 'Review created!');
      setShowModal(false);
      fetchReviews();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this review?')) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to delete review');
      showNotification('Review deleted!');
      fetchReviews();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800/50 backdrop-blur-sm">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center gap-3">
            <FaStar className="text-amber-500" /> Reviews Manager
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Manage customer testimonials shown on the home page.</p>
        </div>
        <button 
          onClick={openModalForNew}
          className="flex items-center gap-2 bg-red-650 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]"
        >
          <FaPlus /> Add New Review
        </button>
      </div>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg text-sm font-bold flex items-center gap-2 ${
              notification.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
            }`}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews List */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
            <FaSpinner className="animate-spin text-4xl mb-4 text-red-600" />
            <p className="font-medium text-zinc-400">Loading reviews...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-20 text-zinc-500 font-medium">No reviews found. Click 'Add New Review' to start.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <div key={review._id} className={`bg-zinc-950 border rounded-xl p-5 relative transition-all ${review.isActive ? 'border-zinc-800' : 'border-red-900/50 opacity-60'}`}>
                
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 ${review.isActive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                  {review.isActive ? <><FaEye /> Active</> : <><FaEyeSlash /> Hidden</>}
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={`text-sm ${i < review.rating ? 'text-amber-500' : 'text-zinc-700'}`} />
                  ))}
                </div>
                
                <h3 className="font-bold text-zinc-100 text-lg leading-tight">{review.name}</h3>
                <p className="text-zinc-500 text-xs mb-3 font-medium">{review.role} • Rented: {review.carRented}</p>
                <p className="text-zinc-400 text-sm italic line-clamp-4">"{review.text}"</p>

                <div className="mt-5 pt-4 border-t border-zinc-800/50 flex gap-2">
                  <button onClick={() => openModalForEdit(review)} className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2">
                    <FaEdit /> Edit
                  </button>
                  <button onClick={() => handleDelete(review._id)} className="flex-1 bg-red-950 hover:bg-red-900 text-red-400 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2">
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  {editingReview ? <FaEdit className="text-red-500"/> : <FaPlus className="text-red-500"/>}
                  {editingReview ? 'Edit Review' : 'Add New Review'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-zinc-400 hover:text-white transition-colors">
                  <FaTimes size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Customer Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="e.g. Rahul Sen" />
                  </div>
                  <div>
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Customer Role / Trip Type</label>
                    <input type="text" name="role" value={formData.role} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="e.g. Business Traveler" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Car Rented</label>
                    <input type="text" name="carRented" value={formData.carRented} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="e.g. Mahindra Thar 4x4" />
                  </div>
                  
                  <div className="sm:col-span-2">
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRatingClick(star)}
                          className={`text-2xl transition-colors ${star <= formData.rating ? 'text-amber-500' : 'text-zinc-700 hover:text-amber-500/50'}`}
                        >
                          <FaStar />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Review Text</label>
                    <textarea name="text" value={formData.text} onChange={handleInputChange} required rows="4" className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-3 text-sm text-white focus:outline-none resize-none" placeholder="Write the customer's review here..."></textarea>
                  </div>

                  <div className="sm:col-span-2 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleInputChange} className="w-5 h-5 accent-red-600 cursor-pointer rounded bg-zinc-800 border-zinc-700" />
                      <div>
                        <p className="text-zinc-200 text-sm font-bold">Show on Website</p>
                        <p className="text-zinc-500 text-xs">If unchecked, this review will be hidden from the public home page.</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-zinc-800">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg text-sm font-bold transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-red-650 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                    {isSubmitting ? <><FaSpinner className="animate-spin" /> Saving...</> : 'Save Review'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
