'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useBooking } from '@/context/BookingContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 text-white px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="inline-block">
          <Image 
            src="/ParthCarRental_logo_v2.png" 
            alt="ParthCarRental" 
            width={200} 
            height={70} 
            priority 
            className="w-36 sm:w-48 h-auto object-contain" 
          />
        </Link>

        {/* Desktop Links - Center */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-red-500 transition font-medium">Home</Link>
          <Link href="/about-us" className="hover:text-red-500 transition font-medium">About Us</Link>
          <Link href="/cars" className="hover:text-red-500 transition font-medium">Cars</Link>
          <Link href="/services" className="hover:text-red-500 transition font-medium">Services</Link>
          <Link href="/tours" className="hover:text-red-500 transition font-medium">Day Tours</Link>
          <Link href="/blog" className="hover:text-red-500 transition font-medium">Blog</Link>
          <Link href="/contact-us" className="hover:text-red-500 transition font-medium">Contact Us</Link>
        </div>

        {/* Book Now - Right */}
        <div className="hidden md:flex">
          <button
            onClick={openBooking}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded font-bold transition cursor-pointer"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 px-4 pb-4 bg-zinc-950/95 backdrop-blur border border-zinc-800 rounded-xl">
          <Link href="/" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about-us" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/cars" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Cars</Link>
          <Link href="/services" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link href="/tours" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Day Tours</Link>
          <Link href="/blog" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Blog</Link>
          <Link href="/contact-us" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          <button
            onClick={() => {
              setMenuOpen(false);
              openBooking();
            }}
            className="bg-red-600 text-white px-4 py-2 rounded text-center font-bold cursor-pointer"
          >
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}
