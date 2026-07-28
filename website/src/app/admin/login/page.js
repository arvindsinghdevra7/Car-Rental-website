'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaShieldAlt } from 'react-icons/fa';

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      // Backend login endpoint check
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }

      if (data.user.role !== 'admin') {
        throw new Error('Access denied. Admin role required.');
      }

      // Store JWT token & admin data in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('admin', JSON.stringify(data.user));

      // Redirect to Admin Bookings page directly
      router.push('/admin/dashboard/bookings');

    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 relative overflow-hidden">
      
      {/* Background Visual red blur glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-10 w-full max-w-md shadow-2xl relative z-10 space-y-6"
      >
        
        {/* Title & Icon Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center bg-red-600/10 text-red-500 p-4 rounded-full mb-2">
            <FaShieldAlt size={28} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Admin Portal</h2>
          <p className="text-zinc-500 text-xs sm:text-sm font-medium">Log in to manage your Parth Rental fleet & bookings.</p>
        </div>

        {/* Display Error Message if login fails */}
        {errorMsg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-red-500/10 border border-red-500/20 text-red-400 p-3.5 rounded-xl text-xs sm:text-sm text-center font-semibold"
          >
            ⚠️ {errorMsg}
          </motion.div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email / Username field */}
          <div>
            <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <FaEnvelope size={14} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. admin@parthrental.com"
                required
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-all placeholder-zinc-600"
              />
            </div>
          </div>

          {/* Password field with toggle visibility */}
          <div>
            <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <FaLock size={14} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl pl-10 pr-10 py-3 text-sm text-white focus:outline-none transition-all placeholder-zinc-700"
              />
              {/* Show/Hide password toggle */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3 rounded-xl text-sm transition-all duration-300 shadow-lg hover:shadow-red-600/10 mt-6 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
          </button>

        </form>

      </motion.div>

    </main>
  );
}
