'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGlobe,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
  FaSearch
} from 'react-icons/fa';

export default function SeoManagerPage() {
  const [seoConfigs, setSeoConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState({ text: '', type: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingConfig, setEditingConfig] = useState(null); // null means adding a new config

  // Form State
  const [formData, setFormData] = useState({
    targetSlug: '',
    metaTitle: '',
    metaDescription: '',
    metaImage: '/og-image.jpg',
    keywordsInput: '',
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['WebPage']
  });

  const availableSchemas = [
    'WebSite',
    'WebPage',
    'LocalBusiness',
    'Organization',
    'FAQPage',
    'BreadcrumbList',
    'Service',
    'PostalAddress',
    'ContactPage',
    'AboutPage'
  ];

  const fetchSeoConfigs = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seo`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('API communication error');
      const data = await res.json();
      setSeoConfigs(data);
    } catch (err) {
      console.error('Error fetching SEO configurations:', err);
      setError('Could not fetch SEO config data from the server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSeoConfigs();
    const storedUser = localStorage.getItem('admin');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleOpenAddModal = () => {
    setEditingConfig(null);
    setFormData({
      targetSlug: '',
      metaTitle: '',
      metaDescription: '',
      metaImage: '/og-image.jpg',
      keywordsInput: '',
      indexNoindex: true,
      followNofollow: true,
      schemaType: ['WebPage']
    });
    setError('');
    setShowModal(true);
  };

  const handleOpenEditModal = (config) => {
    setEditingConfig(config);
    setFormData({
      targetSlug: config.targetSlug,
      metaTitle: config.metaTitle,
      metaDescription: config.metaDescription,
      metaImage: config.metaImage || '/og-image.jpg',
      keywordsInput: Array.isArray(config.keywords) ? config.keywords.join(', ') : '',
      indexNoindex: config.indexNoindex !== false,
      followNofollow: config.followNofollow !== false,
      schemaType: config.schemaType || ['WebPage']
    });
    setError('');
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSchemaToggle = (schema) => {
    setFormData((prev) => {
      const updated = prev.schemaType.includes(schema)
        ? prev.schemaType.filter((s) => s !== schema)
        : [...prev.schemaType, schema];
      return { ...prev, schemaType: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Session expired. Please log in.');
      return;
    }

    // Process keywords
    const keywordsArray = formData.keywordsInput
      ? formData.keywordsInput.split(',').map((k) => k.trim()).filter(Boolean)
      : [];

    const payload = {
      targetSlug: formData.targetSlug.trim(),
      metaTitle: formData.metaTitle.trim(),
      metaDescription: formData.metaDescription.trim(),
      metaImage: formData.metaImage.trim(),
      keywords: keywordsArray,
      indexNoindex: formData.indexNoindex,
      followNofollow: formData.followNofollow,
      schemaType: formData.schemaType
    };

    try {
      let res;
      if (editingConfig) {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seo/${editingConfig._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
      } else {
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seo`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });
      }

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to save SEO config.');
      }

      showNotification(
        editingConfig ? 'SEO Configuration updated successfully!' : 'New SEO Configuration registered successfully!',
        'success'
      );
      await fetchSeoConfigs();
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this SEO configuration profile?')) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seo/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) throw new Error('Failed to delete SEO profile');

      showNotification('SEO profile configuration deleted successfully.', 'success');
      await fetchSeoConfigs();
    } catch (err) {
      alert(err.message);
    }
  };

  const showNotification = (text, type = 'success') => {
    setStatusMsg({ text, type });
    setTimeout(() => setStatusMsg({ text: '', type: '' }), 4000);
  };

  const filteredConfigs = seoConfigs.filter(
    (c) =>
      c.targetSlug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.metaTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading configurations...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FaGlobe className="text-red-500" />
            SEO & Schema Manager
          </h1>
          <p className="text-zinc-500 text-xs font-medium mt-0.5">
            Optimize metadata tags, specify keyword parameters, and configure Google structured JSON-LD schemas per page.
          </p>
        </div>

        {currentUser?.adminType !== 'sub' ? (
          <button
            onClick={handleOpenAddModal}
            className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-2"
          >
            <FaPlus size={10} /> Add SEO Path
          </button>
        ) : (
          <span className="px-3 py-1 rounded bg-zinc-800 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
            View-Only Access
          </span>
        )}
      </div>

      {/* Notifications */}
      {statusMsg.text && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-3 rounded-lg text-xs font-bold ${
            statusMsg.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          {statusMsg.type === 'success' ? '✅' : '⚠️'} {statusMsg.text}
        </motion.div>
      )}

      {/* Search Input */}
      <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 items-center gap-2.5 max-w-sm">
        <FaSearch className="text-zinc-500 text-xs" />
        <input
          type="text"
          placeholder="Filter config by slug or title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-transparent border-none text-xs text-white focus:outline-none placeholder-zinc-500"
        />
      </div>

      {/* Main Table Row List */}
      <div className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider text-[9px] bg-zinc-950/40">
                <th className="py-3 px-4">Route Path</th>
                <th className="py-3 px-4">Meta Page Title & Description</th>
                <th className="py-3 px-4">Search Crawl</th>
                <th className="py-3 px-4">Structured Schemas</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-semibold text-zinc-300">
              {filteredConfigs.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-zinc-500">
                    No SEO profiles configured. Click "Add SEO Path" to create your first config.
                  </td>
                </tr>
              ) : (
                filteredConfigs.map((config) => (
                  <tr key={config._id} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="py-3.5 px-4">
                      <code className="text-red-500 font-bold tracking-wide">{config.targetSlug}</code>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs sm:max-w-sm">
                      <span className="text-white font-bold block truncate">{config.metaTitle}</span>
                      <span className="text-[10px] text-zinc-500 block truncate mt-0.5 leading-relaxed">{config.metaDescription}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex gap-1.5">
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border ${
                          config.indexNoindex ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {config.indexNoindex ? 'Index' : 'NoIndex'}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase border ${
                          config.followNofollow ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                          {config.followNofollow ? 'Follow' : 'NoFollow'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[220px]">
                        {config.schemaType.map((schema, i) => (
                          <span key={i} className="bg-red-500/5 border border-red-500/15 text-[8px] text-red-400 font-extrabold px-1.5 py-0.5 rounded uppercase">
                            {schema}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {currentUser?.adminType !== 'sub' ? (
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => handleOpenEditModal(config)}
                            className="bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold py-1 px-2.5 rounded-lg text-[10px] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <FaEdit size={8} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(config._id)}
                            className="bg-zinc-950 border border-zinc-800 hover:border-red-600/40 text-zinc-400 hover:text-red-500 py-1 px-2 rounded-lg text-[10px] transition-colors cursor-pointer"
                          >
                            <FaTrash size={8} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-zinc-500 italic font-bold">No Actions</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT MODAL DIALOG */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-zinc-900 border border-zinc-800 text-white rounded-2xl w-full max-w-lg p-5 sm:p-6 shadow-2xl z-10 max-h-[85vh] overflow-y-auto scrollbar-thin"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-red-600 rounded-t-2xl" />

              {/* Header */}
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h3 className="text-base font-bold text-white">{editingConfig ? 'Edit SEO Path Configuration' : 'Add New SEO Path Config'}</h3>
                  <p className="text-zinc-500 text-[10px] mt-0.5">Optimize search rankings and microdata indexing.</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-zinc-400 hover:text-white bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 p-1.5 rounded-full text-xs transition cursor-pointer"
                >
                  <FaTimes />
                </button>
              </div>

              {error && (
                <div className="mb-4 p-2.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-lg">
                  ⚠️ {error}
                </div>
              )}

              {/* Form Input fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Target URL path */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Target Route / Slug Path</label>
                  <input
                    type="text"
                    name="targetSlug"
                    value={formData.targetSlug}
                    onChange={handleInputChange}
                    placeholder="e.g. /about-us or /cars"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                {/* Meta Title */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                    Meta Page Title <span className="text-zinc-500 font-medium">({formData.metaTitle.length}/70 chars)</span>
                  </label>
                  <input
                    type="text"
                    name="metaTitle"
                    value={formData.metaTitle}
                    onChange={handleInputChange}
                    placeholder="e.g. Best Car Rentals in Udaipur | Parth Rental"
                    required
                    maxLength={70}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                {/* Meta Description */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">
                    Meta Page Description <span className="text-zinc-500 font-medium">({formData.metaDescription.length}/160 chars)</span>
                  </label>
                  <textarea
                    rows={3}
                    name="metaDescription"
                    value={formData.metaDescription}
                    onChange={handleInputChange}
                    placeholder="e.g. Explore Rajasthan in comfort. Rent self drive SUVs, luxury sedans and premium motorbikes at Udaipur airport..."
                    required
                    maxLength={160}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none resize-none"
                  />
                </div>

                {/* Meta Image */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Meta Social Image URL / Asset Path</label>
                  <input
                    type="text"
                    name="metaImage"
                    value={formData.metaImage}
                    onChange={handleInputChange}
                    placeholder="e.g. /og-image.jpg"
                    required
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                {/* Keywords input */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Search Keywords (Comma-separated)</label>
                  <input
                    type="text"
                    name="keywordsInput"
                    value={formData.keywordsInput}
                    onChange={handleInputChange}
                    placeholder="e.g. car rental, self drive, thar rent, rent bike udaipur"
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>

                {/* Toggles (index/follow) */}
                <div className="grid grid-cols-2 gap-4 bg-zinc-950/60 p-3 rounded-lg border border-zinc-850">
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-zinc-300">
                    <input
                      type="checkbox"
                      name="indexNoindex"
                      checked={formData.indexNoindex}
                      onChange={handleInputChange}
                      className="accent-red-650 cursor-pointer w-4 h-4"
                    />
                    <span>Allow Google Indexing</span>
                  </label>

                  <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-zinc-300">
                    <input
                      type="checkbox"
                      name="followNofollow"
                      checked={formData.followNofollow}
                      onChange={handleInputChange}
                      className="accent-red-650 cursor-pointer w-4 h-4"
                    />
                    <span>Follow Links on Page</span>
                  </label>
                </div>

                {/* Schema Multi Select checkboxes */}
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Active Google JSON-LD Schema Graphs</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-zinc-950/40 p-3 rounded-lg border border-zinc-850">
                    {availableSchemas.map((schema) => {
                      const isChecked = formData.schemaType.includes(schema);
                      return (
                        <button
                          type="button"
                          key={schema}
                          onClick={() => handleSchemaToggle(schema)}
                          className={`px-2 py-1.5 rounded text-[10px] font-bold text-left border cursor-pointer transition ${
                            isChecked
                              ? 'bg-red-600/10 text-red-400 border-red-600/35'
                              : 'bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-zinc-300'
                          }`}
                        >
                          {isChecked ? '✓ ' : '+ '} {schema}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg text-xs transition cursor-pointer mt-4"
                >
                  Save Configuration
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
