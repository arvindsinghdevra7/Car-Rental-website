'use client';

import { createContext, useContext, useState } from 'react';

// 1. Ek context (broadcast channel) create kiya
const BookingContext = createContext();

// 2. Ek Provider component banaya jo children ko surround karega aur state provide karega
export function BookingProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  // Modal ko open karne ka function
  const openBooking = () => {
    setIsOpen(true);
  };

  // Modal ko close karne ka function
  const closeBooking = () => {
    setIsOpen(false);
  };

  return (
    // Jo values hum share karna chahte hain use 'value' prop me bhejenge
    <BookingContext.Provider value={{ isOpen, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

// 3. Custom Hook banaya taaki kisi bhi component me Context use karna easy ho
export function useBooking() {
  return useContext(BookingContext);
}
