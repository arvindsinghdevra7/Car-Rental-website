'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50  text-white px-6 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/">
          <Image src="/Parthcarlogo.png" alt="ParthCarRental" width={150} height={55} />
        </Link>

        {/* Desktop Links - Center */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-red-500 transition font-medium">Home</Link>
          <Link href="/about-us" className="hover:text-red-500 transition font-medium">About Us</Link>
          <Link href="/cars" className="hover:text-red-500 transition font-medium">Cars</Link>
          <Link href="/services" className="hover:text-red-500 transition font-medium">Services</Link>
          <Link href="/blog" className="hover:text-red-500 transition font-medium">Blog</Link>
          <Link href="/contact-us" className="hover:text-red-500 transition font-medium">Contact Us</Link>
        </div>

        {/* Book Now - Right */}
        <div className="hidden md:flex">
          <Link href="/booking"
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded font-bold transition">
            Book Now
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 px-4 pb-4">
          <Link href="/" className="hover:text-red-500">Home</Link>
          <Link href="/about-us" className="hover:text-red-500">About Us</Link>
          <Link href="/cars" className="hover:text-red-500">Cars</Link>
          <Link href="/services" className="hover:text-red-500">Services</Link>
          <Link href="/blog" className="hover:text-red-500">Blog</Link>
          <Link href="/contact-us" className="hover:text-red-500">Contact Us</Link>
          <Link href="/booking" className="bg-red-600 text-white px-4 py-2 rounded text-center font-bold">
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
