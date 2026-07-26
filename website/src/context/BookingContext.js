'use client';

import { createContext, useContext, useState, useEffect } from 'react';

// 1. Ek context (broadcast channel) create kiya
const BookingContext = createContext();

// 2. Ek Provider component banaya jo children ko surround karega aur state provide karega
export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCarId, setSelectedCarId] = useState(null); // Track loaded car selection

  // Dynamic Global Settings State (with standard fallbacks)
  const [settings, setSettings] = useState({
    phone: '+91 86192 21676',
    timings: 'Monday - Saturday: 09:00 AM - 08:00 PM',
    email: 'Parthrentalsudaipur@gmail.com',
    address: '6, Chittor Rd, Before Transport Nagar, Adarsh Nagar, Nakoda Nagar, Udaipur, Rajasthan 313001',
    facebookUrl: 'https://facebook.com',
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    whatsappNumber: '919352335772',
    whatsappTooltip: 'Chat with our Rajasthan Tour Expert!',
    whatsappMessage: 'Hello! I am planning a trip and would like to inquire about booking a vehicle.',
    minAgeCar: 21,
    minAgeBike: 18,
    securityDepositTerms: 'Security deposit varies based on vehicle class. Refundable immediately upon drop-off subject to inspection.',
    fuelPolicyTerms: 'Fuel is provided on a Same-to-Same basis. Refund calculations apply on lower fuel return states.'
  });

  // Fetch settings once on mount
  useEffect(() => {
    const fetchGlobalSettings = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/global`);
        if (res.ok) {
          const data = await res.json();
          setSettings(data);
        }
      } catch (err) {
        console.warn('Backend global API offline. Running in offline fallback mode.');
      }
    };
    fetchGlobalSettings();
  }, []);

  // Modal ko open karne ka function (carId optional parameter ke sath)
  const openBooking = (carId = null) => {
    // Prevent React synthetic events (button clicks) from accidentally being saved as carId
    if (typeof carId === 'object') {
      carId = null;
    }
    setSelectedCarId(carId);
    setIsOpen(true);
  };

  // Modal ko close karne ka function
  const closeBooking = () => {
    setSelectedCarId(null);
    setIsOpen(false);
  };

  return (
    // Jo values hum share karna chahte hain use 'value' prop me bhejenge
    <BookingContext.Provider value={{ isOpen, selectedCarId, openBooking, closeBooking, settings }}>
      {children}
    </BookingContext.Provider>
  );
}

// 3. Custom Hook banaya taaki kisi bhi component me Context use karna easy ho
export function useBooking() {
  return useContext(BookingContext);
}
