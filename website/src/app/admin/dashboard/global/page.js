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
      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card Group 1: Header & Contact Settings */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-zinc-850 pb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                <FaPhoneAlt className="text-red-500 text-xs sm:text-sm" /> 
                Header & Top Bar Settings
              </h3>
              <p className="text-zinc-500 text-[10px] mt-0.5 font-medium uppercase tracking-wider">
                Updates top navigation bar contact details
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Display Contact Phone</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Top Bar & Footer</span>
                </div>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 86192 21676"
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Support Email Address</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Top Bar & Footer</span>
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="info@parthcarrental.com"
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Working Hours Label</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Footer Only</span>
                </div>
                <input
                  type="text"
                  name="timings"
                  value={formData.timings}
                  onChange={handleChange}
                  placeholder="Mon - Sat: 9:00 AM - 8:00 PM"
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Card Group 2: Office & Social Redirects */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-zinc-850 pb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                <FaMapMarkerAlt className="text-red-500 text-xs sm:text-sm" /> 
                Office Location & Social Settings
              </h3>
              <p className="text-zinc-500 text-[10px] mt-0.5 font-medium uppercase tracking-wider">
                Updates physical address blocks and social redirects
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Physical Office Address</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Footer Address Block</span>
                </div>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Office address details..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Facebook Link</label>
                  </div>
                  <input
                    type="url"
                    name="facebookUrl"
                    value={formData.facebookUrl}
                    onChange={handleChange}
                    placeholder="https://facebook.com"
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Instagram Link</label>
                  </div>
                  <input
                    type="url"
                    name="instagramUrl"
                    value={formData.instagramUrl}
                    onChange={handleChange}
                    placeholder="https://instagram.com"
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card Group 3: Floating WhatsApp Widget */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-zinc-850 pb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                <FaWhatsapp className="text-red-500 text-xs sm:text-sm" /> 
                WhatsApp Chat Button Widget
              </h3>
              <p className="text-zinc-500 text-[10px] mt-0.5 font-medium uppercase tracking-wider">
                Configures the floating click-to-chat action widget
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">WhatsApp Number</label>
                  </div>
                  <input
                    type="text"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="e.g. 918619221676"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Glow Tooltip Text</label>
                  </div>
                  <input
                    type="text"
                    name="whatsappTooltip"
                    value={formData.whatsappTooltip}
                    onChange={handleChange}
                    placeholder="Chat on WhatsApp"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Prefilled Chat Template Message</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">WhatsApp API URL</span>
                </div>
                <textarea
                  name="whatsappMessage"
                  value={formData.whatsappMessage}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Hello! I would like to inquire..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Card Group 4: Booking Modal Policy Constraints */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="border-b border-zinc-850 pb-3">
              <h3 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
                <FaUserCheck className="text-red-500 text-xs sm:text-sm" /> 
                Booking Modal & Policy Rules
              </h3>
              <p className="text-zinc-500 text-[10px] mt-0.5 font-medium uppercase tracking-wider">
                Configures accordion terms and age limits in reservation popup
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Min Age (Cars)</label>
                  </div>
                  <input
                    type="number"
                    name="minAgeCar"
                    value={formData.minAgeCar}
                    onChange={handleChange}
                    min="18"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Min Age (Bikes)</label>
                  </div>
                  <input
                    type="number"
                    name="minAgeBike"
                    value={formData.minAgeBike}
                    onChange={handleChange}
                    min="16"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Security Deposit Policy</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Modal Accordion</span>
                </div>
                <textarea
                  name="securityDepositTerms"
                  value={formData.securityDepositTerms}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Security deposit instructions..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none transition-colors"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-zinc-400 text-xs font-extrabold uppercase tracking-wider">Fuel Return Policy Description</label>
                  <span className="bg-zinc-950 text-zinc-500 text-[9px] font-black uppercase px-2 py-0.5 rounded border border-zinc-850">Modal Accordion</span>
                </div>
                <textarea
                  name="fuelPolicyTerms"
                  value={formData.fuelPolicyTerms}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Same-to-same return instructions..."
                  required
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none transition-colors"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Submit Actions Block */}
        <div className="flex justify-end pt-4 border-t border-zinc-850">
          <button
            type="submit"
            disabled={saving}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-2 disabled:opacity-50"
          >
            <FaSave size={14} />
            {saving ? 'Saving Configurations...' : 'Save Configurations'}
          </button>
        </div>

      </form>

    </div>
  );
}
