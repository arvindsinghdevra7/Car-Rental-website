'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCar, 
  FaMotorcycle, 
  FaPlus, 
  FaEdit, 
  FaTrashAlt, 
  FaCheck, 
  FaTimes, 
  FaSave,
  FaRupeeSign,
  FaTag
} from 'react-icons/fa';

export default function VehiclesManagerPage() {
  const [vehicles, setVehicles] = useState([]);
  const [activeTab, setActiveTab] = useState('car'); // 'car' (Sedan, SUV, Hatchback, Luxury) or 'bike' (Bike)
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState('');

  // Modal Controls
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null); // null means adding a new vehicle
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    category: 'SUV', // Default
    pricePerDay: '',
    price12Hr: '',
    price24Hr: '',
    price3to6Days: '',
    price7PlusDays: '',
    image: '', // Default empty for new upload
    isAvailable: true
  });

  const fetchVehicles = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars`);
      if (!res.ok) throw new Error('API communication error');
      const data = await res.json();
      setVehicles(data);
      setIsLive(true);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
      setVehicles([]);
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // Filter list by selected tab
  const filteredVehicles = vehicles.filter((v) => {
    if (activeTab === 'car') {
      return v.category !== 'Bike';
    } else {
      return v.category === 'Bike';
    }
  });

  const handleOpenAddModal = () => {
    setEditingVehicle(null);
    setFormData({
      brand: '',
      model: '',
      category: activeTab === 'car' ? 'SUV' : 'Bike',
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: activeTab === 'car' ? 5 : 2,
      pricePerDay: '',
      price12Hr: '',
      price24Hr: '',
      price3to6Days: '',
      price7PlusDays: '',
      image: '', // No default image for new vehicle
      isAvailable: true
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      brand: vehicle.brand,
      model: vehicle.model,
      category: vehicle.category,
      transmission: vehicle.transmission || 'Manual',
      fuel: vehicle.fuel || 'Petrol',
      seats: vehicle.seats || (vehicle.category === 'Bike' ? 2 : 5),
      pricePerDay: vehicle.pricePerDay || '',
      price12Hr: vehicle.price12Hr || '',
      price24Hr: vehicle.price24Hr || vehicle.pricePerDay || '',
      price3to6Days: vehicle.price3to6Days || '',
      price7PlusDays: vehicle.price7PlusDays || '',
      image: vehicle.image || '',
      isAvailable: vehicle.isAvailable
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const parsedVal = type === 'checkbox' ? checked : (name.startsWith('price') ? parseInt(value) || '' : value);
    setFormData((prev) => {
      const next = { ...prev, [name]: parsedVal };
      if (name === 'price24Hr') {
        next.pricePerDay = parsedVal;
      }
      return next;
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const token = localStorage.getItem('token');
    const uploadData = new FormData();
    uploadData.append('image', file);

    setUploadingImage(true);
    setError('');

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}` // Optional, if backend upload requires auth
        },
        body: uploadData
      });

      if (!res.ok) throw new Error('Failed to upload image');
      const data = await res.json();
      
      // Update form data with Cloudinary URL
      setFormData(prev => ({ ...prev, image: data.url }));
    } catch (err) {
      console.error(err);
      setError('Failed to upload image. Please try again.');
    } finally {
      setUploadingImage(false);
    }
  };

  // Submit Add / Edit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Authentication session expired. Please log in.');
      return;
    }

    try {
      let res;
      if (editingVehicle) {
        // Update request (PUT)
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars/${editingVehicle._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
      } else {
        // Create request (POST)
        res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
      }

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to submit vehicle data');
      }

      await fetchVehicles();
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete vehicle
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to remove this vehicle from the fleet database?')) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error('Failed to delete vehicle');
      }

      await fetchVehicles();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading vehicle lists...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FaCar className="text-red-500" />
            Vehicles Inventory
          </h1>
          <p className="text-zinc-500 text-xs font-medium mt-0.5">
            Register new models, adjust prices, edit vehicle details, or toggle availability.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-4 py-2 rounded-lg text-xs transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-2">
          <FaPlus size={10} /> Add New Vehicle
        </button>
      </div>

      {/* Main Tabs (Cars vs Bikes) */}
      <div className="flex justify-between items-center border-b border-zinc-800/80 pb-4 gap-4 flex-wrap">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('car')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
              activeTab === 'car'
                ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800/60 hover:text-white'
            }`}
          >
            <FaCar size={14} /> Cars Room
          </button>
          
          <button
            onClick={() => setActiveTab('bike')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-2 border ${
              activeTab === 'bike'
                ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-800/60 hover:text-white'
            }`}
          >
            <FaMotorcycle size={14} /> Bikes & Scooters
          </button>
        </div>

        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border shrink-0 ${
          isLive 
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
          {isLive ? 'Live DB Synced' : 'Offline / Demo Mode'}
        </div>
      </div>

      {/* Grid of Vehicles Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredVehicles.length === 0 ? (
            <div className="col-span-full bg-zinc-900/40 border border-zinc-850 p-12 rounded-2xl text-center text-zinc-500">
              No vehicles registered under this category yet.
            </div>
          ) : (
            filteredVehicles.map((vehicle) => (
              <motion.div
                key={vehicle._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between hover:border-zinc-800 transition-colors"
              >
                
                {/* Image & Status Area */}
                <div className="bg-zinc-950 p-4 relative h-36 flex items-center justify-center border-b border-zinc-850">
                  <img
                    src={vehicle.image || (activeTab === 'car' ? '/creta.webp' : '/activa.webp')}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="max-h-24 object-contain"
                  />
                  
                  {/* Availability Badge */}
                  <span className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase border ${
                    vehicle.isAvailable 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {vehicle.isAvailable ? 'Available' : 'Booked'}
                  </span>
                </div>

                {/* Details Body */}
                <div className="p-4 sm:p-5 space-y-3.5 flex-grow">
                  <div className="space-y-0.5">
                    <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black flex items-center gap-1">
                      <FaTag size={8} /> {vehicle.category}
                    </span>
                    <h3 className="text-white text-base font-bold truncate leading-tight">
                      {vehicle.brand} <span className="font-extrabold text-red-500">{vehicle.model}</span>
                    </h3>
                  </div>

                  <div className="bg-zinc-950/60 p-3 rounded-xl border border-zinc-850/80 space-y-1.5 text-[11px] leading-relaxed">
                    <div className="flex justify-between text-zinc-500 font-extrabold uppercase text-[9px]">
                      <span>12 Hours</span>
                      <span className="text-white font-black">₹{vehicle.price12Hr || '-'}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500 font-extrabold uppercase text-[9px]">
                      <span>24 Hours</span>
                      <span className="text-white font-black">₹{vehicle.price24Hr || vehicle.pricePerDay}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500 font-extrabold uppercase text-[9px]">
                      <span>3-6 Days</span>
                      <span className="text-red-400 font-black">₹{vehicle.price3to6Days || '-'}/day</span>
                    </div>
                    <div className="flex justify-between text-zinc-500 font-extrabold uppercase text-[9px]">
                      <span>7+ Days</span>
                      <span className="text-emerald-400 font-black">₹{vehicle.price7PlusDays || '-'}/day</span>
                    </div>
                  </div>
                </div>

                {/* Actions Bottom Bar */}
                <div className="px-4 pb-4 flex gap-2">
                  <button
                    onClick={() => handleOpenEditModal(vehicle)}
                    className="flex-grow bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-extrabold py-2 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <FaEdit size={10} /> Edit Price
                  </button>
                  <button
                    onClick={() => handleDelete(vehicle._id)}
                    className="bg-zinc-950 border border-zinc-800 hover:border-red-600/30 text-zinc-500 hover:text-red-500 p-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                    title="Remove from fleet"
                  >
                    <FaTrashAlt size={10} />
                  </button>
                </div>

              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Add/Edit Popup Form Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl"
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-950/40">
              <h3 className="text-sm sm:text-base font-extrabold text-white">
                {editingVehicle ? 'Edit Vehicle Details' : 'Add New Vehicle to Fleet'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-zinc-500 hover:text-white text-sm cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mx-5 mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded-xl">
                ⚠️ {error}
              </div>
            )}

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Brand / Make</label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    placeholder="e.g. Hyundai"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Model Name</label>
                  <input
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleInputChange}
                    placeholder="e.g. Creta"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div>
                <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Category Class</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none cursor-pointer"
                >
                  {activeTab === 'car' ? (
                    <>
                      <option value="SUV">SUV</option>
                      <option value="Sedan">Sedan</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Luxury">Luxury</option>
                    </>
                  ) : (
                    <option value="Bike">Bike / Scooter</option>
                  )}
                </select>
              </div>

              {/* Flexible Price Rates Section */}
              <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-850 space-y-4">
                <h4 className="text-zinc-200 text-xs font-black uppercase tracking-wider border-b border-zinc-800 pb-2 flex items-center gap-1.5">
                  💰 Rental Rate Slabs (INR ₹)
                </h4>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* 12 Hour Rate */}
                  <div>
                    <label className="block text-zinc-400 text-[9px] font-extrabold uppercase tracking-wider mb-1">12-Hour Rate</label>
                    <input
                      type="number"
                      name="price12Hr"
                      value={formData.price12Hr}
                      onChange={handleInputChange}
                      placeholder="e.g. 1200"
                      min="50"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* 24 Hour Rate */}
                  <div>
                    <label className="block text-zinc-400 text-[9px] font-extrabold uppercase tracking-wider mb-1">24-Hour (Base) *</label>
                    <input
                      type="number"
                      name="price24Hr"
                      value={formData.price24Hr}
                      onChange={handleInputChange}
                      placeholder="e.g. 1800"
                      required
                      min="100"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* 3-6 Days Rate */}
                  <div>
                    <label className="block text-zinc-400 text-[9px] font-extrabold uppercase tracking-wider mb-1">3-6 Days (Per Day)</label>
                    <input
                      type="number"
                      name="price3to6Days"
                      value={formData.price3to6Days}
                      onChange={handleInputChange}
                      placeholder="e.g. 1600"
                      min="100"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* 7+ Days Rate */}
                  <div>
                    <label className="block text-zinc-400 text-[9px] font-extrabold uppercase tracking-wider mb-1">7+ Days (Per Day)</label>
                    <input
                      type="number"
                      name="price7PlusDays"
                      value={formData.price7PlusDays}
                      onChange={handleInputChange}
                      placeholder="e.g. 1400"
                      min="100"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* NEW FIELDS: Transmission, Fuel, Seats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Transmission</label>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Fuel Type</label>
                  <select
                    name="fuel"
                    value={formData.fuel}
                    onChange={handleInputChange}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Seats</label>
                  <input
                    type="number"
                    name="seats"
                    value={formData.seats}
                    onChange={handleInputChange}
                    placeholder="e.g. 5"
                    min="1"
                    max="15"
                    required
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] font-extrabold uppercase tracking-wider mb-1.5">Vehicle Image</label>
                <div className="flex items-center gap-3">
                  {formData.image && (
                    <img 
                      src={formData.image} 
                      alt="Preview" 
                      className="w-12 h-12 rounded object-cover border border-zinc-700 bg-zinc-900"
                    />
                  )}
                  <div className="flex-grow">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-xl px-3 py-1.5 text-xs sm:text-sm text-zinc-400 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-zinc-800 file:text-white hover:file:bg-zinc-700 focus:outline-none cursor-pointer"
                    />
                    {uploadingImage && <p className="text-[9px] text-red-500 font-bold mt-1 tracking-wide">Uploading to Cloudinary...</p>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  name="isAvailable"
                  id="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleInputChange}
                  className="w-4 h-4 rounded text-red-600 bg-zinc-950 border-zinc-800 focus:ring-red-600 focus:ring-offset-zinc-900 cursor-pointer"
                />
                <label htmlFor="isAvailable" className="text-zinc-400 text-xs font-bold uppercase tracking-wide cursor-pointer select-none">
                  Available for Rental Showroom
                </label>
              </div>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800/80 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-zinc-950 border border-zinc-850 hover:bg-zinc-900 text-zinc-400 hover:text-white font-extrabold px-4 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs transition-all shadow-lg hover:shadow-red-600/10 cursor-pointer flex items-center gap-1.5"
                >
                  <FaSave size={10} />
                  {editingVehicle ? 'Update Vehicle' : 'Register Vehicle'}
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
}
