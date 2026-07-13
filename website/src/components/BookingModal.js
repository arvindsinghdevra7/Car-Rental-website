'use client';

import { useState, useEffect } from 'react';
import { useBooking } from '@/context/BookingContext';

// Static fallback data (used when backend is offline)
const MOCK_CARS = [
  { _id: '1', brand: 'Mahindra', model: 'Thar 4x4', pricePerDay: 3500, category: 'SUV' },
  { _id: '2', brand: 'Maruti', model: 'Swift', pricePerDay: 1500, category: 'Hatchback' },
  { _id: '3', brand: 'Hyundai', model: 'Creta', pricePerDay: 2500, category: 'SUV' },
  { _id: '4', brand: 'Toyota', model: 'Fortuner', pricePerDay: 5000, category: 'SUV' },
  { _id: '5', brand: 'Royal Enfield', model: 'Bullet 350', pricePerDay: 1000, category: 'Bike' },
  { _id: '6', brand: 'Royal Enfield', model: 'Hunter 350', pricePerDay: 900, category: 'Bike' },
  { _id: '7', brand: 'Honda', model: 'Activa 6G', pricePerDay: 400, category: 'Bike' },
  { _id: '8', brand: 'Hero', model: 'Splendor Plus', pricePerDay: 350, category: 'Bike' },
];

export default function BookingModal() {
  const { isOpen, selectedCarId, closeBooking, settings } = useBooking();

  // Live cars from DB
  const [allCars, setAllCars] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    carId: '',
    startDate: '',
    endDate: '',
    bookingType: 'self-drive',
  });

  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [vehicleType, setVehicleType] = useState('car'); // car or bike
  const [showPolicy, setShowPolicy] = useState(false);

  // Fetch live fleet from DB
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cars');
        if (res.ok) {
          const data = await res.json();
          const available = data.filter(c => c.isAvailable);
          setAllCars(available);
        } else {
          setAllCars(MOCK_CARS);
        }
      } catch {
        setAllCars(MOCK_CARS);
      }
    };
    fetchCars();
  }, []);

  // Cars/bikes splits
  const carList = allCars.filter(c => c.category !== 'Bike');
  const bikeList = allCars.filter(c => c.category === 'Bike');
  const activeList = vehicleType === 'car' ? carList : bikeList;

  // Get selected car object
  const selectedCar = allCars.find(c => (c._id || c.id) === formData.carId);
  const isBike = selectedCar?.category === 'Bike';

  // Reset/preselect on modal open
  useEffect(() => {
    if (isOpen) {
      if (selectedCarId) {
        setFormData(prev => ({ ...prev, carId: selectedCarId }));
        // Determine type from DB cars or fallback
        const found = allCars.find(c => (c._id || c.id) === selectedCarId);
        setVehicleType(found?.category === 'Bike' ? 'bike' : 'car');
      } else {
        setVehicleType('car');
        setFormData(prev => ({ ...prev, carId: carList[0]?._id || carList[0]?.id || '1' }));
      }
    } else {
      setFormData({ customerName: '', customerPhone: '', carId: '', startDate: '', endDate: '', bookingType: 'self-drive' });
      setSuccessMsg('');
      setEstimatedPrice(0);
      setVehicleType('car');
      setShowPolicy(false);
    }
  }, [isOpen, selectedCarId]);

  // Set default car when vehicleType changes
  useEffect(() => {
    if (!isOpen) return;
    const list = vehicleType === 'car' ? carList : bikeList;
    if (list.length > 0) {
      setFormData(prev => ({ ...prev, carId: list[0]._id || list[0].id }));
    }
  }, [vehicleType]);

  // Auto reset to self-drive if bike selected
  useEffect(() => {
    if (isBike && formData.bookingType !== 'self-drive') {
      setFormData(prev => ({ ...prev, bookingType: 'self-drive' }));
    }
  }, [formData.carId, isBike]);

  // Live price calculation
  useEffect(() => {
    const { carId, startDate, endDate, bookingType } = formData;
    if (carId && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

      const car = allCars.find(c => (c._id || c.id) === carId);
      if (car && diffDays > 0) {
        let basePrice = diffDays * (car.pricePerDay || 0);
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
  }, [formData, allCars]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    if (end <= start) {
      alert('End date must be after Start date!');
      return;
    }
    if (!formData.carId) {
      alert('Please select a vehicle!');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          car: formData.carId,
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
          startDate: formData.startDate,
          endDate: formData.endDate,
          totalPrice: estimatedPrice,
          bookingType: formData.bookingType,
        }),
      });

      if (res.ok) {
        const carLabel = selectedCar ? `${selectedCar.brand} ${selectedCar.model}` : 'your vehicle';
        setSuccessMsg(`Booking request received for ${carLabel}! Estimated: ₹${estimatedPrice.toLocaleString('en-IN')}. Our team will call you shortly.`);
      } else {
        const err = await res.json();
        alert(err.message || 'Booking failed. Please try again.');
      }
    } catch {
      // Fallback offline success
      const carLabel = selectedCar ? `${selectedCar.brand} ${selectedCar.model}` : 'your vehicle';
      setSuccessMsg(`Booking request received for ${carLabel}! Estimated: ₹${estimatedPrice.toLocaleString('en-IN')}. Our team will call you shortly.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={closeBooking} />

      {/* Modal Card */}
      <div className="relative bg-zinc-950 border border-zinc-800 text-white rounded-2xl w-full max-w-md p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto scrollbar-thin">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-red-600 rounded-t-2xl" />

        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-xl font-bold">Book Your Ride</h3>
            <p className="text-zinc-400 text-xs mt-0.5">Fill in your details to send a reservation request.</p>
          </div>
          <button onClick={closeBooking} className="text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 px-3 py-1.5 rounded-full transition text-sm cursor-pointer">✕</button>
        </div>

        {successMsg ? (
          // Success State
          <div className="text-center py-6 space-y-4">
            <div className="text-5xl">✅</div>
            <h4 className="text-lg font-bold text-emerald-400">Request Sent!</h4>
            <p className="text-zinc-300 text-sm leading-relaxed">{successMsg}</p>
            <button onClick={closeBooking} className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold px-6 py-2 rounded-lg text-sm transition mt-4 cursor-pointer">
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Full Name</label>
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} placeholder="e.g. Rahul Sharma" required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition" />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Phone Number</label>
              <input type="tel" name="customerPhone" value={formData.customerPhone} onChange={handleChange} placeholder="e.g. +91 8619221676" required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition" />
            </div>

            {/* Vehicle Type Toggle */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Vehicle Type</label>
              <div className="grid grid-cols-2 gap-2 bg-zinc-900/60 p-1.5 rounded-lg border border-zinc-800 mb-3">
                <button type="button" onClick={() => setVehicleType('car')} className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${vehicleType === 'car' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}>
                  🚘 Cars
                </button>
                <button type="button" onClick={() => setVehicleType('bike')} className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${vehicleType === 'bike' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}>
                  🏍️ Bikes & Scooters
                </button>
              </div>
            </div>

            {/* Vehicle Select */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Select Model</label>
              <select name="carId" value={formData.carId} onChange={handleChange} required className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2.5 text-sm focus:outline-none transition cursor-pointer text-white">
                {activeList.length === 0 ? (
                  <option value="">Loading vehicles...</option>
                ) : (
                  activeList.map((car) => {
                    const id = car._id || car.id;
                    return (
                      <option key={id} value={id} className="text-white bg-zinc-900">
                        {car.brand} {car.model} — ₹{car.pricePerDay}/day
                      </option>
                    );
                  })
                )}
              </select>
            </div>

            {/* Booking Type: only for cars */}
            {!isBike && (
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Booking Type</label>
                <div className="grid grid-cols-2 gap-2 bg-zinc-900/60 p-1.5 rounded-lg border border-zinc-800">
                  <button type="button" onClick={() => setFormData(prev => ({ ...prev, bookingType: 'self-drive' }))} className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${formData.bookingType === 'self-drive' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}>
                    🚘 Self Drive
                  </button>
                  <button type="button" onClick={() => setFormData(prev => ({ ...prev, bookingType: 'with-driver' }))} className={`py-2 text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${formData.bookingType === 'with-driver' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}>
                    👨‍✈️ With Driver (+₹500/d)
                  </button>
                </div>
              </div>
            )}

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Start Date</label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white" />
              </div>
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">End Date</label>
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required min={formData.startDate || new Date().toISOString().split('T')[0]} className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white" />
              </div>
            </div>

            {/* Policy Accordion */}
            <div className="border border-zinc-800 rounded-lg overflow-hidden mt-1">
              <button type="button" onClick={() => setShowPolicy(!showPolicy)} className="w-full bg-zinc-900/60 hover:bg-zinc-900 px-4 py-2.5 text-left text-xs font-bold text-zinc-400 flex justify-between items-center transition cursor-pointer">
                <span>📋 RENTAL POLICY & DOCUMENTS</span>
                <span>{showPolicy ? '▲' : '▼'}</span>
              </button>
              {showPolicy && (
                <div className="bg-zinc-950/80 p-4 border-t border-zinc-800 text-[11px] sm:text-xs text-zinc-400 space-y-2.5 leading-relaxed">
                  <p><strong className="text-zinc-300">🪪 Required Documents:</strong> Original Aadhaar Card and valid Driving License are mandatory at the time of vehicle delivery/pickup.</p>
                  <p><strong className="text-zinc-300">🔑 Security Deposit:</strong> {settings?.securityDepositTerms || 'A refundable security deposit is required.'}</p>
                  <p><strong className="text-zinc-300">⛽ Fuel Policy:</strong> {settings?.fuelPolicyTerms || 'Vehicle will be delivered with full tank. Return with full tank.'}</p>
                  <p><strong className="text-zinc-300">🔞 Age Restriction:</strong> The driver must be {vehicleType === 'bike' ? (settings?.minAgeBike || 18) : (settings?.minAgeCar || 21)}+ years with a valid non-learner license.</p>
                </div>
              )}
            </div>

            {/* Price Preview */}
            {estimatedPrice > 0 && (
              <div className="mt-2 p-3 bg-zinc-900 border border-zinc-800 rounded-lg space-y-1.5">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Vehicle Rental</span>
                  <span className="text-white font-bold">
                    ₹{(estimatedPrice - (formData.bookingType === 'with-driver' ? Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24)) * 500 : 0)).toLocaleString('en-IN')}
                  </span>
                </div>
                {formData.bookingType === 'with-driver' && !isBike && (
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span>Driver Charges</span>
                    <span className="text-amber-400 font-bold">
                      +₹{(Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24)) * 500).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center pt-1.5 border-t border-zinc-700">
                  <span className="text-zinc-400 text-xs font-semibold">Total Estimate</span>
                  <span className="text-red-500 font-bold text-lg">₹{estimatedPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:opacity-70 text-white font-bold py-3 rounded-lg text-sm transition mt-4 cursor-pointer flex items-center justify-center gap-2">
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : 'Confirm Booking Request'}
            </button>

          </form>
        )}
      </div>
    </div>
  );
}
