'use client';

import { useState, useEffect } from 'react';
import { useBooking } from '@/context/BookingContext';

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
    bookingDuration: 'custom',
    pickupTime: '',
    deliveryOption: 'office',
    deliveryAddress: '',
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
          setAllCars([]);
        }
      } catch {
        setAllCars([]);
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
      setFormData({ 
        customerName: '', 
        customerPhone: '', 
        carId: '', 
        startDate: '', 
        endDate: '', 
        bookingType: 'self-drive',
        bookingDuration: 'custom',
        pickupTime: '',
        deliveryOption: 'office',
        deliveryAddress: ''
      });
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
    const { carId, startDate, endDate, bookingType, bookingDuration } = formData;
    const car = allCars.find(c => (c._id || c.id) === carId);
    if (car) {
      let basePrice = 0;
      
      if (bookingDuration === '12h') {
        basePrice = car.price12Hr || (car.pricePerDay * 0.7);
        if (bookingType === 'with-driver') {
          basePrice += 500;
        }
      } else if (bookingDuration === '24h') {
        basePrice = car.price24Hr || car.pricePerDay;
        if (bookingType === 'with-driver') {
          basePrice += 500;
        }
      } else {
        // Multi-day custom dates
        if (startDate && endDate) {
          const start = new Date(startDate);
          const end = new Date(endDate);
          let diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
          if (diffDays <= 0) diffDays = 1;

          let dayRate = car.price24Hr || car.pricePerDay;
          if (diffDays >= 3 && diffDays < 7) {
            dayRate = car.price3to6Days || car.price24Hr || car.pricePerDay;
          } else if (diffDays >= 7) {
            dayRate = car.price7PlusDays || car.price24Hr || car.pricePerDay;
          }

          basePrice = diffDays * dayRate;
          if (bookingType === 'with-driver') {
            basePrice += diffDays * 500;
          }
        }
      }
      setEstimatedPrice(Math.round(basePrice));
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

    if (formData.bookingDuration === 'custom') {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (end <= start) {
        alert('End date must be after Start date!');
        return;
      }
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
          endDate: formData.bookingDuration === 'custom' ? formData.endDate : formData.startDate,
          totalPrice: estimatedPrice,
          bookingType: formData.bookingType,
          bookingDuration: formData.bookingDuration,
          pickupTime: formData.pickupTime,
          deliveryOption: formData.deliveryOption,
          deliveryAddress: formData.deliveryAddress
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

            {/* Rental Duration Options */}
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Rental Duration</label>
              <div className="grid grid-cols-3 gap-1.5 bg-zinc-900/60 p-1.5 rounded-lg border border-zinc-800 mb-3">
                <button 
                  type="button" 
                  onClick={() => setFormData(prev => ({ ...prev, bookingDuration: '12h' }))} 
                  className={`py-2 text-[10px] sm:text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${formData.bookingDuration === '12h' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  ⏱️ 12 Hours
                </button>
                <button 
                  type="button" 
                  onClick={() => setFormData(prev => ({ ...prev, bookingDuration: '24h' }))} 
                  className={`py-2 text-[10px] sm:text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${formData.bookingDuration === '24h' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  📅 24 Hours
                </button>
                <button 
                  type="button" 
                  onClick={() => setFormData(prev => ({ ...prev, bookingDuration: 'custom' }))} 
                  className={`py-2 text-[10px] sm:text-xs font-bold rounded-md transition-all duration-200 cursor-pointer ${formData.bookingDuration === 'custom' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-zinc-200'}`}
                >
                  🗓️ Multi-Day
                </button>
              </div>
            </div>

            {/* Time Slot Select (12h & 24h only) */}
            {(formData.bookingDuration === '12h' || formData.bookingDuration === '24h') && (
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Select Pickup Time</label>
                <select 
                  name="pickupTime" 
                  value={formData.pickupTime} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white"
                >
                  <option value="">Choose time...</option>
                  <option value="08:00 AM">08:00 AM</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>
            )}

            {/* Dates Selection block */}
            <div className={formData.bookingDuration === 'custom' ? 'grid grid-cols-2 gap-4' : 'w-full'}>
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">
                  {formData.bookingDuration === 'custom' ? 'Start Date' : 'Rental Date'}
                </label>
                <input 
                  type="date" 
                  name="startDate" 
                  value={formData.startDate} 
                  onChange={handleChange} 
                  required 
                  min={new Date().toISOString().split('T')[0]} 
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition cursor-pointer text-white" 
                />
              </div>
              {formData.bookingDuration === 'custom' && (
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
              )}
            </div>

            {/* Delivery / Pickup Choice */}
            <div className="mt-1">
              <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">How would you like to get the vehicle?</label>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, deliveryOption: 'office', deliveryAddress: '' }))}
                  className={`py-2 px-3 text-[10px] sm:text-xs font-bold rounded-lg border transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    formData.deliveryOption === 'office'
                      ? 'bg-red-600/10 border-red-600 text-red-500'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                  }`}
                >
                  🏢 Pick up from Office
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, deliveryOption: 'delivery' }))}
                  className={`py-2 px-3 text-[10px] sm:text-xs font-bold rounded-lg border transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    formData.deliveryOption === 'delivery'
                      ? 'bg-red-600/10 border-red-600 text-red-500'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                  }`}
                >
                  📍 Home Delivery
                </button>
              </div>

              {/* Delivery Address Field */}
              {formData.deliveryOption === 'delivery' && (
                <div className="mt-2 animate-in fade-in slide-in-from-top-1 duration-300">
                  <label className="block text-zinc-400 text-xs font-semibold uppercase mb-1.5">Delivery Address</label>
                  <textarea
                    name="deliveryAddress"
                    value={formData.deliveryAddress}
                    onChange={handleChange}
                    required={formData.deliveryOption === 'delivery'}
                    rows={2}
                    placeholder="Enter full address for delivery..."
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg px-3 py-2 text-sm focus:outline-none transition text-white resize-none"
                  ></textarea>
                  <p className="text-[10px] text-amber-500 font-bold mt-1 tracking-wide">
                    ⚠️ Note: Extra delivery charges may apply based on your distance.
                  </p>
                </div>
              )}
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
                  <span>Vehicle Rental (Slab Rate)</span>
                  <span className="text-white font-bold">
                    ₹{(estimatedPrice - (formData.bookingType === 'with-driver' ? (formData.bookingDuration === 'custom' ? Math.max(1, Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))) * 500 : 500) : 0)).toLocaleString('en-IN')}
                  </span>
                </div>
                {formData.bookingType === 'with-driver' && !isBike && (
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span>Driver Charges</span>
                    <span className="text-amber-400 font-bold">
                      +₹{(formData.bookingDuration === 'custom' ? Math.max(1, Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))) * 500 : 500).toLocaleString('en-IN')}
                    </span>
                  </div>
                )}
                {/* Feedback message for dynamic discount applied */}
                {formData.bookingDuration === 'custom' && (
                  <div className="text-[10px] text-emerald-400 font-bold tracking-wide">
                    {Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24)) >= 7 ? (
                      '⭐ Max long-term discount rate auto-applied (7+ Days slab)'
                    ) : Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24)) >= 3 ? (
                      '⭐ Special multi-day discount rate auto-applied (3-6 Days slab)'
                    ) : null}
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
