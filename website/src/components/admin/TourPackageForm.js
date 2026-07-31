'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaSave, FaTimes, FaPlus, FaTrash, FaImage, FaSpinner } from 'react-icons/fa';
import Image from 'next/image';

export default function TourPackageForm({ initialData = null, isEdit = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingImageFor, setUploadingImageFor] = useState(null); // 'hero' or place index

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    heroImage: initialData?.heroImage || '',
    shortDescription: initialData?.shortDescription || '',
    places: initialData?.places || []
  });

  const heroInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Auto-generate slug from title if not editing
      ...(name === 'title' && !isEdit && {
        slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
      })
    }));
  };

  const handlePlaceChange = (index, field, value) => {
    const newPlaces = [...formData.places];
    newPlaces[index][field] = value;
    setFormData({ ...formData, places: newPlaces });
  };

  const addPlace = () => {
    setFormData({
      ...formData,
      places: [...formData.places, { title: '', description: '', image: '' }]
    });
  };

  const removePlace = (index) => {
    const newPlaces = formData.places.filter((_, i) => i !== index);
    setFormData({ ...formData, places: newPlaces });
  };

  // Generic Image Upload Handler
  const handleImageUpload = async (e, type, index = null) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size should be less than 2MB");
      return;
    }

    setUploadingImageFor(type === 'hero' ? 'hero' : `place_${index}`);

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload`, {
        method: 'POST',
        body: uploadData
      });

      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();

      if (type === 'hero') {
        setFormData(prev => ({ ...prev, heroImage: data.url }));
      } else {
        handlePlaceChange(index, 'image', data.url);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image.");
    } finally {
      setUploadingImageFor(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.heroImage) return alert("Hero image is required");
    for (let i = 0; i < formData.places.length; i++) {
      if (!formData.places[i].image) return alert(`Image is missing for place #${i + 1}`);
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const url = isEdit 
        ? `${process.env.NEXT_PUBLIC_API_URL}/tour-packages/id/${initialData._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/tour-packages`;
      
      const res = await fetch(url, {
        method: isEdit ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert(`Tour Package ${isEdit ? 'updated' : 'created'} successfully!`);
        router.push('/admin/dashboard/tour-packages');
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.message}`);
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-zinc-900 p-6 md:p-8 rounded-3xl border border-zinc-800">
      
      {/* Basic Info */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white border-b border-zinc-800 pb-2">Basic Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-zinc-400 mb-2">Package Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-zinc-400 mb-2">URL Slug</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              required
              className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-zinc-400 mb-2">Short Description</label>
          <textarea
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            required
            rows="3"
            className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl py-3 px-4 focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-zinc-400 mb-2">Hero Image</label>
          <div className="flex items-start gap-4">
            {formData.heroImage ? (
              <div className="relative w-48 h-32 rounded-xl overflow-hidden border border-zinc-700 bg-zinc-900">
                <Image src={formData.heroImage} alt="Hero" fill className="object-contain" />
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, heroImage: ''})}
                  className="absolute top-2 right-2 bg-red-600 p-1.5 rounded-lg text-white hover:bg-red-700"
                >
                  <FaTrash size={12} />
                </button>
              </div>
            ) : (
              <div 
                onClick={() => heroInputRef.current?.click()}
                className="w-48 h-32 border-2 border-dashed border-zinc-700 rounded-xl flex flex-col items-center justify-center text-zinc-500 cursor-pointer hover:border-red-500 hover:text-red-500 transition-colors bg-zinc-950"
              >
                {uploadingImageFor === 'hero' ? <FaSpinner className="animate-spin text-2xl mb-2" /> : <FaImage className="text-2xl mb-2" />}
                <span className="text-sm font-medium">{uploadingImageFor === 'hero' ? 'Uploading...' : 'Upload Image'}</span>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*" 
              ref={heroInputRef} 
              onChange={(e) => handleImageUpload(e, 'hero')} 
              className="hidden" 
            />
          </div>
        </div>
      </div>

      {/* Places To Visit */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
          <h2 className="text-xl font-bold text-white">Places to Visit</h2>
          <button
            type="button"
            onClick={addPlace}
            className="flex items-center gap-2 text-sm bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            <FaPlus size={12} /> Add Place
          </button>
        </div>

        {formData.places.length === 0 && (
          <p className="text-zinc-500 text-sm italic">No places added yet. Click "Add Place" to begin.</p>
        )}

        {formData.places.map((place, index) => (
          <div key={index} className="bg-zinc-950 p-5 rounded-2xl border border-zinc-800 relative">
            <button
              type="button"
              onClick={() => removePlace(index)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-red-500 p-2"
              title="Remove Place"
            >
              <FaTimes />
            </button>
            
            <h4 className="text-red-500 font-bold mb-4">Place #{index + 1}</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Title</label>
                  <input
                    type="text"
                    value={place.title}
                    onChange={(e) => handlePlaceChange(index, 'title', e.target.value)}
                    required
                    className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-lg py-2 px-3 focus:ring-2 focus:ring-red-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Description</label>
                  <textarea
                    value={place.description}
                    onChange={(e) => handlePlaceChange(index, 'description', e.target.value)}
                    required
                    rows="4"
                    className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-lg py-2 px-3 focus:ring-2 focus:ring-red-600 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1">Image</label>
                {place.image ? (
                  <div className="relative w-full h-40 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-900">
                    <Image src={place.image} alt="Place" fill className="object-contain" />
                    <button 
                      type="button"
                      onClick={() => handlePlaceChange(index, 'image', '')}
                      className="absolute top-2 right-2 bg-red-600 p-1.5 rounded text-white hover:bg-red-700"
                    >
                      <FaTrash size={10} />
                    </button>
                  </div>
                ) : (
                  <div className="relative w-full h-40 border-2 border-dashed border-zinc-700 rounded-lg flex flex-col items-center justify-center text-zinc-500 bg-zinc-900">
                    {uploadingImageFor === `place_${index}` ? (
                      <FaSpinner className="animate-spin text-2xl mb-2" />
                    ) : (
                      <>
                        <FaImage className="text-2xl mb-2" />
                        <span className="text-xs font-medium">Click to Upload</span>
                      </>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => handleImageUpload(e, 'place', index)} 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-4 pt-6 border-t border-zinc-800">
        <button
          type="button"
          onClick={() => router.push('/admin/dashboard/tour-packages')}
          className="px-6 py-3 text-zinc-400 hover:text-white font-bold transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading || uploadingImageFor !== null}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-red-600/20 flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? <FaSpinner className="animate-spin" /> : <FaSave />}
          {isEdit ? 'Update Package' : 'Save Package'}
        </button>
      </div>

    </form>
  );
}
