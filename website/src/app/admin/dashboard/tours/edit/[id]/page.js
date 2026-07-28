'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaSave, FaImage, FaPlus, FaTrash } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

export default function EditTour({ params }) {
  const unwrappedParams = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    duration: '',
    price: '',
    priceNote: '',
    imagePosition: 'object-center',
    shortDescription: '',
    overview: '',
    highlights: [''],
    itinerary: [{ time: '', title: '', description: '' }]
  });

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours/id/${unwrappedParams.id}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setFormData({
            title: data.title || '',
            slug: data.slug || '',
            duration: data.duration || '',
            price: data.price || '',
            priceNote: data.priceNote || '',
            imagePosition: data.imagePosition || 'object-center',
            shortDescription: data.shortDescription || '',
            overview: data.overview || '',
            highlights: data.highlights?.length ? data.highlights : [''],
            itinerary: data.itinerary?.length ? data.itinerary : [{ time: '', title: '', description: '' }]
          });
          setImagePreview(data.image); // Set initial preview from DB
        } else {
          alert('Failed to load tour details');
          router.push('/admin/dashboard/tours');
        }
      } catch (err) {
        console.error(err);
        alert('Server error');
      } finally {
        setFetching(false);
      }
    };
    fetchTour();
  }, [unwrappedParams.id, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size should be less than 2MB');
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Highlights Handlers
  const handleHighlightChange = (index, value) => {
    const newHighlights = [...formData.highlights];
    newHighlights[index] = value;
    setFormData({ ...formData, highlights: newHighlights });
  };
  const addHighlight = () => setFormData({ ...formData, highlights: [...formData.highlights, ''] });
  const removeHighlight = (index) => {
    const newHighlights = formData.highlights.filter((_, i) => i !== index);
    setFormData({ ...formData, highlights: newHighlights.length ? newHighlights : [''] });
  };

  // Itinerary Handlers
  const handleItineraryChange = (index, field, value) => {
    const newItinerary = [...formData.itinerary];
    newItinerary[index][field] = value;
    setFormData({ ...formData, itinerary: newItinerary });
  };
  const addItineraryStep = () => setFormData({ ...formData, itinerary: [...formData.itinerary, { time: '', title: '', description: '' }] });
  const removeItineraryStep = (index) => {
    const newItinerary = formData.itinerary.filter((_, i) => i !== index);
    setFormData({ ...formData, itinerary: newItinerary.length ? newItinerary : [{ time: '', title: '', description: '' }] });
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.image; // Return existing image if no new file
    const formDataUpload = new FormData();
    formDataUpload.append('image', imageFile);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload`, {
        method: 'POST',
        body: formDataUpload
      });
      const data = await res.json();
      if (res.ok) return data.imageUrl;
      throw new Error(data.message || 'Image upload failed');
    } catch (error) {
      console.error('Upload Error:', error);
      alert('Failed to upload new image');
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.shortDescription) {
      alert('Please fill required fields');
      return;
    }

    setLoading(true);
    try {
      const imageUrl = await uploadImage();
      if (!imageUrl && imageFile) {
        // Upload failed
        setLoading(false);
        return;
      }

      const token = localStorage.getItem('token');
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours/id/${unwrappedParams.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          ...(imageUrl && { image: imageUrl }), // Only update image if new one uploaded
          highlights: formData.highlights.filter(h => h.trim() !== ''),
          itinerary: formData.itinerary.filter(i => i.title.trim() !== '')
        })
      });

      if (res.ok) {
        alert('Tour updated successfully!');
        router.push('/admin/dashboard/tours');
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to update tour');
      }
    } catch (error) {
      console.error(error);
      alert('Server error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="text-white text-center py-20">Loading tour data...</div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6">
      
      <div className="flex items-center justify-between bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
        <div className="flex items-center gap-4">
          <Link href="/admin/dashboard/tours" className="p-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white rounded-xl transition-colors">
            <FaArrowLeft />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-white">Edit Tour</h1>
            <p className="text-zinc-400 text-sm">{formData.title}</p>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg"
        >
          {loading ? 'Saving...' : <><FaSave /> Update Tour</>}
        </button>
      </div>

      <form className="bg-zinc-900 rounded-3xl border border-zinc-800 p-6 sm:p-8 space-y-8">
        
        {/* Basic Info */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Basic Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Tour Title *</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">URL Slug *</label>
              <input type="text" name="slug" value={formData.slug} onChange={handleChange} required className="w-full bg-zinc-800 border border-zinc-700 text-zinc-400 rounded-xl p-3 focus:outline-none focus:border-red-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Duration *</label>
              <input type="text" name="duration" value={formData.duration} onChange={handleChange} required className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Price *</label>
              <input type="text" name="price" value={formData.price} onChange={handleChange} required className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Price Note</label>
              <input type="text" name="priceNote" value={formData.priceNote} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
            </div>
          </div>
        </div>

        {/* Descriptions */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Descriptions</h2>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Short Description (For Cards) *</label>
            <textarea name="shortDescription" value={formData.shortDescription} onChange={handleChange} required rows={2} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Full Overview (For Detail Page) *</label>
            <textarea name="overview" value={formData.overview} onChange={handleChange} required rows={4} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-white border-b border-zinc-800 pb-2">Tour Image</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Update Banner Image (Optional)</label>
              <input type="file" accept="image/*" onChange={handleImageChange} className="w-full bg-zinc-800 border border-zinc-700 text-zinc-400 rounded-xl p-2 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-red-500/10 file:text-red-500 hover:file:bg-red-500/20" />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase mb-2">Image Position (CSS)</label>
              <select name="imagePosition" value={formData.imagePosition} onChange={handleChange} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none">
                <option value="object-center">Center (Default)</option>
                <option value="object-top">Top</option>
                <option value="object-bottom">Bottom</option>
              </select>
            </div>
            {imagePreview && (
              <div className="md:col-span-2 relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-zinc-700">
                <Image src={imagePreview} alt="Preview" fill className={`object-cover ${formData.imagePosition}`} />
              </div>
            )}
          </div>
        </div>

        {/* Highlights */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-lg font-bold text-white">Tour Highlights</h2>
            <button type="button" onClick={addHighlight} className="text-xs font-bold text-red-500 hover:text-red-400 flex items-center gap-1"><FaPlus /> Add Highlight</button>
          </div>
          <div className="space-y-3">
            {formData.highlights.map((hl, index) => (
              <div key={index} className="flex gap-2">
                <input type="text" value={hl} onChange={(e) => handleHighlightChange(index, e.target.value)} className="flex-grow bg-zinc-800 border border-zinc-700 text-white rounded-xl p-3 focus:outline-none" />
                <button type="button" onClick={() => removeHighlight(index)} className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl"><FaTrash /></button>
              </div>
            ))}
          </div>
        </div>

        {/* Itinerary */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-lg font-bold text-white">Itinerary Timeline</h2>
            <button type="button" onClick={addItineraryStep} className="text-xs font-bold text-red-500 hover:text-red-400 flex items-center gap-1"><FaPlus /> Add Step</button>
          </div>
          <div className="space-y-4">
            {formData.itinerary.map((step, index) => (
              <div key={index} className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700 space-y-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-zinc-400">Step {index + 1}</span>
                  <button type="button" onClick={() => removeItineraryStep(index)} className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg"><FaTrash size={12} /></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Time (Optional)</label>
                    <input type="text" value={step.time} onChange={(e) => handleItineraryChange(index, 'time', e.target.value)} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-lg p-2.5 text-sm" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Title *</label>
                    <input type="text" value={step.title} onChange={(e) => handleItineraryChange(index, 'title', e.target.value)} required className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-lg p-2.5 text-sm" />
                  </div>
                  <div className="md:col-span-3">
                    <label className="block text-[10px] font-bold text-zinc-500 uppercase mb-1">Description *</label>
                    <textarea value={step.description} onChange={(e) => handleItineraryChange(index, 'description', e.target.value)} required rows={2} className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-lg p-2.5 text-sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </form>
    </motion.div>
  );
}
