'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUserPlus, FaTrash, FaShieldAlt, FaUserCheck, FaTimes, FaSpinner, FaUsersCog } from 'react-icons/fa';

export default function ManageAdmins() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'admin',
    adminType: 'sub'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Get logged in user details from localStorage to prevent self deletion
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Unauthorized or failed to load users');
      const data = await res.json();
      setAdmins(data);
    } catch (err) {
      console.error(err);
      setError('Could not load admins list. Ensure you are logged in as a Super Admin.');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openNewModal = () => {
    setFormData({ name: '', email: '', password: '', role: 'admin', adminType: 'sub' });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const token = localStorage.getItem('token');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to register admin');

      showNotification('New Admin registered successfully!');
      setShowModal(false);
      fetchAdmins();
    } catch (err) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleRole = async (id, currentType) => {
    const nextType = currentType === 'super' ? 'sub' : 'super';
    if (!confirm(`Are you sure you want to change this admin to a ${nextType === 'super' ? 'Super Admin' : 'Sub Admin'}?`)) return;
    
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/users/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ adminType: nextType })
      });

      if (!res.ok) throw new Error('Failed to update role');
      showNotification('Role updated successfully!');
      fetchAdmins();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (currentUser && currentUser.id === id) {
      alert('You cannot delete yourself!');
      return;
    }
    if (!confirm('Are you sure you want to delete this admin user? This action cannot be undone.')) return;

    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to delete admin');
      showNotification('Admin deleted successfully!');
      fetchAdmins();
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
            <FaUsersCog className="text-red-500" /> Admin & Staff Management
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Manage portal admin accounts and restrict sub-admin permissions.</p>
        </div>
        <button 
          onClick={openNewModal}
          className="flex items-center gap-2 bg-red-650 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]"
        >
          <FaUserPlus /> Add New Staff / Admin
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

      {/* Admins Table/Grid List */}
      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-6 backdrop-blur-sm overflow-x-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500">
            <FaSpinner className="animate-spin text-4xl mb-4 text-red-600" />
            <p className="font-medium text-zinc-400">Loading admin accounts...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-medium">{error}</div>
        ) : (
          <table className="w-full text-left text-zinc-300 min-w-[600px]">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-4">Name</th>
                <th className="pb-4">Email</th>
                <th className="pb-4">Role/Type</th>
                <th className="pb-4">Created Date</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50 text-sm">
              {admins.map(admin => (
                <tr key={admin._id} className="hover:bg-zinc-800/10 transition-colors">
                  <td className="py-4 font-bold text-white">{admin.name}</td>
                  <td className="py-4 text-zinc-400">{admin.email}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                      admin.adminType === 'super' 
                        ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                        : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                    }`}>
                      {admin.adminType === 'super' ? (
                        <>
                          <FaShieldAlt size={11} /> Super Admin
                        </>
                      ) : (
                        <>
                          <FaUserCheck size={11} /> Sub-Admin (Staff)
                        </>
                      )}
                    </span>
                  </td>
                  <td className="py-4 text-zinc-500 text-xs">
                    {new Date(admin.createdAt).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleToggleRole(admin._id, admin.adminType)}
                        className="bg-zinc-850 hover:bg-zinc-800 text-zinc-300 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                      >
                        Change Role
                      </button>
                      <button 
                        disabled={currentUser && currentUser.id === admin._id}
                        onClick={() => handleDelete(admin._id)}
                        className="bg-red-950/40 hover:bg-red-900 text-red-400 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Registration Modal */}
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
              className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FaUserPlus className="text-red-500"/> Add Admin / Staff Account
                </h2>
                <button onClick={() => setShowModal(false)} className="text-zinc-400 hover:text-white transition-colors">
                  <FaTimes size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="e.g. Ramesh Kumar" />
                </div>
                
                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="e.g. ramesh@parthrental.com" />
                </div>

                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-1.5">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleInputChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none" placeholder="Create safe password" />
                </div>

                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Admin Type / Level</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, adminType: 'sub' }))}
                      className={`py-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 transition-all ${
                        formData.adminType === 'sub'
                          ? 'bg-amber-600/10 border-amber-600 text-amber-500'
                          : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <FaUserCheck />
                      <span>Sub-Admin (Staff)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, adminType: 'super' }))}
                      className={`py-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 transition-all ${
                        formData.adminType === 'super'
                          ? 'bg-red-650/10 border-red-650 text-red-500'
                          : 'bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-800'
                      }`}
                    >
                      <FaShieldAlt />
                      <span>Super Admin (Main)</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-2">
                    {formData.adminType === 'sub' 
                      ? 'Sub-Admin cannot modify Blogs, SEO metadata, or other Admin configurations.' 
                      : 'Super Admin has full system access, including staff and config management.'}
                  </p>
                </div>

                <div className="flex gap-3 pt-4 border-t border-zinc-800">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg text-sm font-bold transition-colors">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-red-650 hover:bg-red-700 text-white rounded-lg text-sm font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
                    {isSubmitting ? <><FaSpinner className="animate-spin" /> Creating...</> : 'Create Account'}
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
