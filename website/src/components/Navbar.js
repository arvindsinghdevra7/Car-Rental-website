'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useBooking } from '@/context/BookingContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [mobilePackagesOpen, setMobilePackagesOpen] = useState(false);
  const { openBooking } = useBooking();

  const tourLinks = [
    { name: 'Udaipur Tour', slug: '/tours/udaipur-local-sightseeing' },
    { name: 'Kumbhalgarh & Ranakpur Tour', slug: '/tours/kumbhalgarh-ranakpur-day-tour' },
    { name: 'Nathdwara & Haldighati Tour', slug: '/tours/nathdwara-haldighati-tour' },
    { name: 'Mount Abu Tour', slug: '/tours/mount-abu-day-tour' },
    { name: 'Chittorgarh Tour', slug: '/tours/chittorgarh-day-tour' },
  ];

  const [tourPackageLinks, setTourPackageLinks] = useState([]);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages`);
        if (res.ok) {
          const data = await res.json();
          setTourPackageLinks(data.map(pkg => ({ name: pkg.title, slug: `/tour-packages/${pkg.slug}` })));
        }
      } catch (err) {
        console.error("Failed to fetch tour packages", err);
      }
    };
    fetchPackages();
  }, []);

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
          
          {/* Services Dropdown */}
          <div className="relative group py-4">
            <Link href="/services" className="hover:text-red-500 transition font-medium flex items-center gap-1">
              Services
              <span className="text-[10px] opacity-70 group-hover:rotate-180 transition-transform">▼</span>
            </Link>
            <div className="absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border border-zinc-100 overflow-hidden text-zinc-800">
              <Link href="/services" className="px-4 py-2 hover:bg-red-50 hover:text-red-600 transition text-sm font-medium flex items-center gap-2">
                <span className="text-red-500 text-[10px]">➤</span> All Rental Services
              </Link>
              <Link href="/udaipur-airport-taxi" className="px-4 py-2 hover:bg-red-50 hover:text-red-600 transition text-sm font-medium flex items-center gap-2">
                <span className="text-red-500 text-[10px]">➤</span> Udaipur Airport Taxi
              </Link>
              <Link href="/wedding-car-rental-udaipur" className="px-4 py-2 hover:bg-red-50 hover:text-red-600 transition text-sm font-medium flex items-center gap-2">
                <span className="text-red-500 text-[10px]">➤</span> Wedding Car Rental
              </Link>
            </div>
          </div>

          <div className="relative group py-4">
            <Link href="/tours" className="hover:text-red-500 transition font-medium flex items-center gap-1">
              Day Tours
              <span className="text-[10px] opacity-70 group-hover:rotate-180 transition-transform">▼</span>
            </Link>
            {/* Desktop Dropdown */}
            <div className="absolute top-full left-0 mt-0 w-60 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border border-zinc-100 overflow-hidden text-zinc-800">
              {tourLinks.map((tour, idx) => (
                <Link key={idx} href={tour.slug} className="px-4 py-2 hover:bg-red-50 hover:text-red-600 transition text-sm font-medium flex items-center gap-2">
                  <span className="text-red-500 text-[10px]">➤</span> {tour.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative group py-4">
            <Link href="/tour-packages" className="hover:text-red-500 transition font-medium flex items-center gap-1">
              Tour Packages
              <span className="text-[10px] opacity-70 group-hover:rotate-180 transition-transform">▼</span>
            </Link>
            {/* Desktop Dropdown */}
            <div className="absolute top-full left-0 mt-0 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-2 border border-zinc-100 overflow-hidden text-zinc-800">
              {tourPackageLinks.map((tour, idx) => (
                <Link key={idx} href={tour.slug} className="px-4 py-2 hover:bg-red-50 hover:text-red-600 transition text-sm font-medium flex items-center gap-2">
                  <span className="text-red-500 text-[10px]">➤</span> {tour.name}
                </Link>
              ))}
            </div>
          </div>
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
        <div className="md:hidden flex flex-col gap-4 mt-4 p-5 bg-zinc-950/95 backdrop-blur border border-zinc-800 rounded-xl">
          <Link href="/" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about-us" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link href="/cars" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Cars</Link>
          
          {/* Services Mobile Dropdown */}
          <div className="flex flex-col">
            <div className="flex justify-between items-center">
              <Link href="/services" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Services</Link>
              <button 
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="px-4 py-1 text-xs bg-zinc-800 rounded text-zinc-300 hover:text-white"
              >
                {mobileServicesOpen ? '▲' : '▼'}
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="flex flex-col gap-3 mt-3 pl-4 border-l-2 border-red-600/50 py-1">
                <Link href="/services" className="hover:text-red-500 text-sm flex items-center gap-2 text-zinc-300" onClick={() => setMenuOpen(false)}>
                  <span className="text-red-500 text-[10px]">➤</span> All Services
                </Link>
                <Link href="/udaipur-airport-taxi" className="hover:text-red-500 text-sm flex items-center gap-2 text-zinc-300" onClick={() => setMenuOpen(false)}>
                  <span className="text-red-500 text-[10px]">➤</span> Udaipur Airport Taxi
                </Link>
                <Link href="/wedding-car-rental-udaipur" className="hover:text-red-500 text-sm flex items-center gap-2 text-zinc-300" onClick={() => setMenuOpen(false)}>
                  <span className="text-red-500 text-[10px]">➤</span> Wedding Car Rental
                </Link>
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex justify-between items-center">
              <Link href="/tours" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Day Tours</Link>
              <button 
                onClick={() => setMobileToursOpen(!mobileToursOpen)}
                className="px-4 py-1 text-xs bg-zinc-800 rounded text-zinc-300 hover:text-white"
              >
                {mobileToursOpen ? '▲' : '▼'}
              </button>
            </div>
            {mobileToursOpen && (
              <div className="flex flex-col gap-3 mt-3 pl-4 border-l-2 border-red-600/50 py-1">
                {tourLinks.map((tour, idx) => (
                  <Link key={idx} href={tour.slug} className="hover:text-red-500 text-sm flex items-center gap-2 text-zinc-300" onClick={() => setMenuOpen(false)}>
                    <span className="text-red-500 text-[10px]">➤</span> {tour.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex justify-between items-center">
              <Link href="/tour-packages" className="hover:text-red-500" onClick={() => setMenuOpen(false)}>Tour Packages</Link>
              <button 
                onClick={() => setMobilePackagesOpen(!mobilePackagesOpen)}
                className="px-4 py-1 text-xs bg-zinc-800 rounded text-zinc-300 hover:text-white"
              >
                {mobilePackagesOpen ? '▲' : '▼'}
              </button>
            </div>
            {mobilePackagesOpen && (
              <div className="flex flex-col gap-3 mt-3 pl-4 border-l-2 border-red-600/50 py-1">
                {tourPackageLinks.map((tour, idx) => (
                  <Link key={idx} href={tour.slug} className="hover:text-red-500 text-sm flex items-center gap-2 text-zinc-300" onClick={() => setMenuOpen(false)}>
                    <span className="text-red-500 text-[10px]">➤</span> {tour.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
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
