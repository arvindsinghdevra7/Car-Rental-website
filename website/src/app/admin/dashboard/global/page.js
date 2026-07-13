'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaGlobe, 
  FaSave, 
  FaPhoneAlt, 
  FaClock, 
  FaMapMarkerAlt, 
  FaWhatsapp, 
  FaUserCheck, 
  FaShareAlt,
  FaEnvelope
} from 'react-icons/fa';

export default function GlobalSettingsPage() {
  const [formData, setFormData] = useState({
    phone: '',
    timings: '',
    email: '',
    address: '',
    facebookUrl: '',
    instagramUrl: '',
    youtubeUrl: '',
    whatsappNumber: '',
    whatsappTooltip: '',
    whatsappMessage: '',
    minAgeCar: 21,
    minAgeBike: 18,
    securityDepositTerms: '',
    fuelPolicyTerms: ''
  });
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [isLive, setIsLive] = useState(false);

  // Fetch current global configurations
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/global');
        if (!res.ok) throw new Error('API communication error');
        
        const data = await res.json();
        setFormData(data);
        setIsLive(true);
      } catch (err) {
        console.warn('Backend offline, using fallback configuration variables for design...');
        // Fallback UI defaults for demo mode
        setFormData({
          phone: '+91 86192 21676',
          timings: 'Monday - Saturday: 09:00 AM - 08:00 PM',
          email: 'info@parthcarrental.com',
          address: '6, Chittor Rd, Before Transport Nagar, Adarsh Nagar, Nakoda Nagar, Udaipur, Rajasthan 313001',
          facebookUrl: 'https://facebook.com',
          instagramUrl: 'https://instagram.com',
          youtubeUrl: 'https://youtube.com',
          whatsappNumber: '918619221676',
          whatsappTooltip: 'Chat with our Rajasthan Tour Expert!',
          whatsappMessage: 'Hello! I am planning a trip and would like to inquire about booking a vehicle.',
          minAgeCar: 21,
          minAgeBike: 18,
          securityDepositTerms: 'Security deposit varies based on vehicle class. Refundable immediately upon drop-off subject to inspection.',
          fuelPolicyTerms: 'Fuel is provided on a Same-to-Same basis. Refund calculations apply on lower fuel return states.'
        });
        setIsLive(false);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: name.startsWith('minAge') ? parseInt(value) || 0 : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication session expired. Please log in.');

      // Update local state for offline testing
      if (!isLive) {
        setStatusMsg({ type: 'success', text: 'Demo Settings saved locally! (Database Offline)' });
        setSaving(false);
        return;
      }

      const res = await fetch('http://localhost:5000/api/global', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to save configurations');
      }

      const updatedData = await res.json();
      setFormData(updatedData);
      setStatusMsg({ type: 'success', text: 'Configurations updated successfully site-wide!' });

    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <FaGlobe className="text-red-500" />
            Global Settings
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm font-medium mt-1">
            Configure contact numbers, rental policy age limits, office addresses, and social redirects.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
          isLive 
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
          {isLive ? 'Live DB Synced' : 'Offline / Demo Mode'}
        </div>
      </div>

      {/* Status Notifications */}
      {statusMsg.text && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl text-xs sm:text-sm font-bold text-center border ${
            statusMsg.type === 'success'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              : 'bg-red-500/10 text-red-400 border-red-500/20'
          }`}
        >
          {statusMsg.type === 'success' ? '✅' : '⚠️'} {statusMsg.text}
        </motion.div>
      )}

      {/* Main Settings Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card Group 1: General Business Contact */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
              <FaPhoneAlt className="text-red-500 text-sm" /> Header & Contact Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Display Contact Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 86192 21676"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Support Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="info@parthcarrental.com"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Business Working Hours</label>
                <input
                  type="text"
                  name="timings"
                  value={formData.timings}
                  onChange={handleChange}
                  placeholder="Mon - Sat: 9:00 AM - 8:00 PM"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Card Group 2: Footer & Address */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
              <FaMapMarkerAlt className="text-red-500 text-sm" /> Office Location Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Physical Address Text</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Office address details..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Facebook Page Link</label>
                <input
                  type="url"
                  name="facebookUrl"
                  value={formData.facebookUrl}
                  onChange={handleChange}
                  placeholder="https://facebook.com/page"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Instagram Page Link</label>
                <input
                  type="url"
                  name="instagramUrl"
                  value={formData.instagramUrl}
                  onChange={handleChange}
                  placeholder="https://instagram.com/profile"
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Card Group 3: WhatsApp Action Button Settings */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
              <FaWhatsapp className="text-red-500 text-sm" /> WhatsApp Chat Widget
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">WhatsApp Business Number (with Country Code, no +)</label>
                <input
                  type="text"
                  name="whatsappNumber"
                  value={formData.whatsappNumber}
                  onChange={handleChange}
                  placeholder="e.g. 918619221676"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Glow Hover Tooltip Text</label>
                <input
                  type="text"
                  name="whatsappTooltip"
                  value={formData.whatsappTooltip}
                  onChange={handleChange}
                  placeholder="Chat with our Tour Expert!"
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Auto-fill Chat Message Template</label>
                <textarea
                  name="whatsappMessage"
                  value={formData.whatsappMessage}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Hello! I would like to inquire about booking..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>

          {/* Card Group 4: Booking Policy Constraints */}
          <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2 border-b border-zinc-800 pb-3">
              <FaUserCheck className="text-red-500 text-sm" /> Booking Policies & Requirements
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Min Age for Cars</label>
                  <input
                    type="number"
                    name="minAgeCar"
                    value={formData.minAgeCar}
                    onChange={handleChange}
                    min="18"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Min Age for Bikes</label>
                  <input
                    type="number"
                    name="minAgeBike"
                    value={formData.minAgeBike}
                    onChange={handleChange}
                    min="16"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Security Deposit Terms Description</label>
                <textarea
                  name="securityDepositTerms"
                  value={formData.securityDepositTerms}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Rules about DL and security deposits..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Fuel Policy Terms Description</label>
                <textarea
                  name="fuelPolicyTerms"
                  value={formData.fuelPolicyTerms}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Same-to-same fuel constraints text..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Submit Actions Block */}
        <div className="flex justify-end pt-4 border-t border-zinc-800/80">
          <button
            type="submit"
            disabled={saving}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-2 disabled:opacity-50"
          >
            <FaSave size={14} />
            {saving ? 'Saving Configurations...' : 'Save Configurations'}
          </button>
        </div>

      </form>

    </div>
  );
}
