'use client';

import { useState, useEffect } from 'react';
import { useBooking } from '@/context/BookingContext';

// Static Mock Cars & Bikes Data for UI Design
const MOCK_CARS = [
  { _id: '1', brand: 'Mahindra', model: 'Thar 4x4', pricePerDay: 3500 },
  { _id: '2', brand: 'Maruti', model: 'Swift', pricePerDay: 1500 },
  { _id: '3', brand: 'Hyundai', model: 'Creta', pricePerDay: 2500 },
  { _id: '4', brand: 'Toyota', model: 'Fortuner', pricePerDay: 5000 },
  { _id: '5', brand: 'Royal Enfield', model: 'Bullet 350', pricePerDay: 1000 },
  { _id: '6', brand: 'Royal Enfield', model: 'Hunter 350', pricePerDay: 900 },
  { _id: '7', brand: 'Honda', model: 'Activa 6G', pricePerDay: 400 },
  { _id: '8', brand: 'Hero', model: 'Splendor Plus', pricePerDay: 350 }
];

export default function BookingModal() {
  const { isOpen, selectedCarId, closeBooking } = useBooking();
  // Form State
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    carId: '1', // Default select Mahindra Thar
    startDate: '',
    endDate: '',
    bookingType: 'self-drive', // New visual option
  });

  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [successMsg, setSuccessMsg] = useState('');
  const [vehicleType, setVehicleType] = useState('car'); // car or bike
  const [showPolicy, setShowPolicy] = useState(false);

  const isBike = ['5', '6', '7', '8'].includes(formData.carId);

  // Reset form when modal opens/closes, and handle preselection
  useEffect(() => {
    if (isOpen) {
      if (selectedCarId) {
        setFormData(prev => ({ ...prev, carId: selectedCarId }));
        const isBikeId = ['5', '6', '7', '8'].includes(selectedCarId);
        setVehicleType(isBikeId ? 'bike' : 'car');
      } else {
        setVehicleType('car');
        setFormData(prev => ({ ...prev, carId: '1' }));
      }
    } else {
      setFormData({
        customerName: '',
        customerPhone: '',
        carId: '1',
        startDate: '',
        endDate: '',
        bookingType: 'self-drive',
      });
      setSuccessMsg('');
      setEstimatedPrice(0);
      setVehicleType('car');
      setShowPolicy(false);
    }
  }, [isOpen, selectedCarId]);

  // Auto reset to self-drive if a bike/scooter is selected
  useEffect(() => {
    if (isBike && formData.bookingType !== 'self-drive') {
      setFormData(prev => ({ ...prev, bookingType: 'self-drive' }));
    }
  }, [formData.carId, isBike]);

  // Live Price Calculation based on Dates & Booking Type
  useEffect(() => {
    const { carId, startDate, endDate, bookingType } = formData;
    if (carId && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      const selectedCar = MOCK_CARS.find(c => c._id === carId);
      if (selectedCar && diffDays > 0) {
        let basePrice = diffDays * selectedCar.pricePerDay;
        
        // Add driver fee (₹1000/day) if option selected
        if (bookingType === 'with-driver') {
          basePrice += diffDays * 500;
        }
        
        setEstimatedPrice(basePrice);
      } else {
        setEstimatedPrice(0);
      }
    } else {
      setEstimatedPrice(0);
    }
  }, [formData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Date validation
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end <= start) {
      alert("End date must be after Start date!");
      return;
    }

    const selectedCar = MOCK_CARS.find(c => c._id === formData.carId);
    
    // Show success message
    setSuccessMsg(`Booking request received for ${selectedCar.brand} ${selectedCar.model}! Total Estimated Price: ₹${estimatedPrice}. Our representative will contact you soon.`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop Overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md" 
        onClick={closeBooking}
      />

      {/* Main Modal Card */}
      <div className="relative bg-zinc-950 border border-zinc-800 text-white rounded-2xl w-full max-w-md p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto scrollbar-thin">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-red-600"></div>

        {/* Modal Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold">Book Your Ride</h3>
            <p className="text-zinc-400 text-xs">Fill in your details to book a car.</p>
          </div>
          <button 
            onClick={closeBooking}
            className="text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-full transition text-sm"
          >
            ✕
          </button>
        </div>

        {successMsg ? (
          // Success State UI
          <div className="text-center py-6 space-y-4">
            <div className="text-5xl">✅</div>
            <h4 className="text-lg font-bold text-emerald-400">Request Sent!</h4>
            <p className="text-zinc-300 text-sm leading-relaxed">{successMsg}</p>
            <button
              onClick={closeBooking}
              className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold px-6 py-2 rounded-lg text-sm transition mt-4"
            >
              Close Window
            </button>
          </div>
        ) : (
          // Booking Form UI
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Full Name</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                required
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Phone Number</label>
              <input
                type="tel"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                required
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition"
              />
            </div>

            {/* Select Vehicle Category (Left-Right Toggle Buttons) */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Vehicle Type</label>
              <div className="grid grid-cols-2 gap-2 bg-zinc-900/60 p-1.5 rounded-lg border border-zinc-800 mb-3">
                <button
                  type="button"
                  onClick={() => {
                    setVehicleType('car');
                    setFormData(prev => ({ ...prev, carId: '1' }));
                  }}
                  className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${
                    vehicleType === 'car'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🚘 Cars
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVehicleType('bike');
                    setFormData(prev => ({ ...prev, carId: '5' }));
                  }}
                  className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${
                    vehicleType === 'bike'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  🏍️ Bikes & Scooters
                </button>
              </div>
            </div>

            {/* Select Vehicle Dropdown */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Select Model</label>
              <select
                name="carId"
                value={formData.carId}
                onChange={handleChange}
                required
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2.5 text-sm focus:outline-none transition cursor-pointer text-white"
              >
                {MOCK_CARS.filter(v => vehicleType === 'car' ? ['1', '2', '3', '4'].includes(v._id) : ['5', '6', '7', '8'].includes(v._id)).map((car) => (
                  <option key={car._id} value={car._id} className="text-white bg-zinc-900">
                    {car.brand} {car.model} (₹{car.pricePerDay}/day)
                  </option>
                ))}
              </select>
            </div>

            {/* Booking Type: Self Drive vs With Driver Toggle */}
            {!isBike && (
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Booking Type</label>
                <div className="grid grid-cols-2 gap-2 bg-zinc-900/60 p-1.5 rounded-lg border border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, bookingType: 'self-drive' }))}
                    className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${
                      formData.bookingType === 'self-drive'
                        ? 'bg-red-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    🚘 Self Drive
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, bookingType: 'with-driver' }))}
                    className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${
                      formData.bookingType === 'with-driver'
                        ? 'bg-red-600 text-white shadow-md'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    👨‍✈️ With Driver (+₹500/d)
                  </button>
                </div>
              </div>
            )}

            {/* Date Pickers Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]} // Cannot select past dates
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white"
                />
              </div>
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white"
                />
              </div>
            </div>

            {/* Policy Accordion Button */}
            <div className="border border-zinc-800 rounded-lg overflow-hidden mt-4">
              <button
                type="button"
                onClick={() => setShowPolicy(!showPolicy)}
                className="w-full bg-zinc-900/60 hover:bg-zinc-900 px-4 py-2.5 text-left text-xs font-bold text-zinc-400 flex justify-between items-center transition cursor-pointer"
              >
                <span>📋 RENTAL POLICY & DOCUMENTS</span>
                <span>{showPolicy ? '▲' : '▼'}</span>
              </button>
              {showPolicy && (
                <div className="bg-zinc-950/80 p-4 border-t border-zinc-800 text-[11px] sm:text-xs text-zinc-400 space-y-2.5 leading-relaxed">
                  <p>
                    <strong className="text-zinc-300">🪪 Required Documents:</strong> Original Aadhaar Card and valid Driving License are mandatory to be verified at the time of vehicle delivery/pickup.
                  </p>
                  <p>
                    <strong className="text-zinc-300">🔑 Security Deposit:</strong> A fully refundable security deposit is applicable depending on the selected vehicle type.
                  </p>
                  <p>
                    <strong className="text-zinc-300">⛽ Fuel Policy:</strong> Vehicles are delivered with some fuel and must be returned with the same fuel level (Same-to-Same policy).
                  </p>
                  <p>
                    <strong className="text-zinc-300">🔞 Age Restriction:</strong> The driver must be 21+ years of age and hold a valid non-learner LMV license.
                  </p>
                </div>
              )}
            </div>

            {/* Live Price Estimation Display */}
            {estimatedPrice > 0 && (
              <div className="mt-4 p-3 bg-zinc-900 border border-zinc-800 rounded-lg flex justify-between items-center animate-pulse">
                <span className="text-zinc-400 text-xs font-medium">Estimated Price:</span>
                <span className="text-red-500 font-bold text-lg">₹{estimatedPrice}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg text-sm transition mt-6 cursor-pointer"
            >
              Confirm Booking
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
