'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCar, FaCalendarCheck, FaUsers, FaChartLine, FaBars, FaTimes, 
  FaSignOutAlt, FaTachometerAlt, FaGlobe, FaEnvelope, FaBlog, FaSearch, FaStar, FaShieldAlt, FaUserCheck, FaMapMarkedAlt, FaSuitcaseRolling
} from 'react-icons/fa';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingBookingsCount, setPendingBookingsCount] = useState(0);
  const [unreadContactsCount, setUnreadContactsCount] = useState(0);

  // Auth Guard Verification
  useEffect(() => {
    const token = localStorage.getItem('token');
    const adminData = localStorage.getItem('admin');

    if (!token || !adminData) {
      // Clear anything just in case
      localStorage.removeItem('token');
      localStorage.removeItem('admin');
      router.push('/admin/login');
    } else {
      setAuthorized(true);
      setAdminUser(JSON.parse(adminData));
    }
  }, [router]);

  // Fetch pending counts for alert dots
  useEffect(() => {
    if (!authorized) return;
    const token = localStorage.getItem('token');
    if (!token) return;

    const fetchCounts = async () => {
      try {
        // Fetch Bookings Count
        const bookingsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (bookingsRes.ok) {
          const bookingsData = await bookingsRes.json();
          const pending = bookingsData.filter(b => b.status === 'pending').length;
          setPendingBookingsCount(pending);
        }

        // Fetch Contacts Count
        const contactsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contacts`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (contactsRes.ok) {
          const contactsData = await contactsRes.json();
          const unread = contactsData.filter(c => c.status === 'unread').length;
          setUnreadContactsCount(unread);
        }
      } catch (err) {
        console.error('Error fetching alert counts:', err);
      }
    };

    fetchCounts();
    // Poll every 20 seconds
    const interval = setInterval(fetchCounts, 20000);
    return () => clearInterval(interval);
  }, [authorized]);

  // Log Out handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    router.push('/admin/login');
  };

  const navLinks = [
    { name: 'Bookings', href: '/admin/dashboard/bookings', icon: <FaCalendarCheck /> },
    { name: 'Vehicles', href: '/admin/dashboard/vehicles', icon: <FaCar /> },
    { name: 'Day Tours', href: '/admin/dashboard/tours', icon: <FaMapMarkedAlt /> },
    { name: 'Tour Packages', href: '/admin/dashboard/tour-packages', icon: <FaSuitcaseRolling /> },
    { name: 'Messages', href: '/admin/dashboard/contacts', icon: <FaEnvelope /> },
    { name: 'Blogs', href: '/admin/dashboard/blogs', icon: <FaBlog /> },
    { name: 'Reviews', href: '/admin/dashboard/reviews', icon: <FaStar /> },
    { name: 'SEO Manager', href: '/admin/dashboard/seo', icon: <FaSearch /> },
    { name: 'Global Settings', href: '/admin/dashboard/global', icon: <FaGlobe /> },
  ];
  if (adminUser?.adminType !== 'sub') {
    navLinks.push({ name: 'Manage Admins', href: '/admin/dashboard/admins', icon: <FaUsers size={16} /> });
  }

  // If not authorized yet, show loader screen
  if (!authorized) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white gap-4">
        <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs sm:text-sm font-semibold tracking-wider uppercase animate-pulse">
          Securing session...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row relative">
      
      {/* 📱 Mobile Top Header Bar */}
      <div className="flex md:hidden items-center justify-between bg-zinc-900 border-b border-zinc-800/60 px-5 py-4 w-full z-40">
        <div className="flex items-center gap-2">
          <FaShieldAlt className="text-red-500 text-lg" />
          <span className="text-sm font-black tracking-wider text-white uppercase">Parth Admin</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-zinc-400 hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      {/* 🖥️ Desktop Sidebar Navigation Container */}
      <aside className="hidden md:flex flex-col w-56 bg-zinc-900 border-r border-zinc-800/80 min-h-screen p-5 justify-between shrink-0">
        <div className="space-y-8">
          
          {/* Logo Header */}
          <div className="flex items-center gap-2.5 px-2">
            <FaShieldAlt className="text-red-500 text-2xl" />
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-widest text-white uppercase leading-none">Parth Rental</span>
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Admin Dashboard</span>
            </div>
          </div>

          {/* Links navigation list */}
          <nav className="space-y-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              let badgeCount = 0;
              if (link.name === 'Bookings') badgeCount = pendingBookingsCount;
              if (link.name === 'Messages') badgeCount = unreadContactsCount;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                    isActive 
                      ? 'bg-red-600 text-white shadow-md shadow-red-600/10' 
                      : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {link.icon}
                    {link.name}
                  </div>
                  {badgeCount > 0 && (
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600 shadow-[0_0_8px_#ef4444]"></span>
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Info Block & Logout Button */}
        <div className="space-y-4 pt-6 border-t border-zinc-800/60">
          {adminUser && (
            <div className="flex items-center gap-3 px-2">
              <div className="bg-red-500/10 p-2 rounded-xl text-red-400">
                <FaUserCheck size={16} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-extrabold text-white truncate">{adminUser.name}</span>
                <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                  {adminUser.adminType === 'super' ? 'Super Admin' : 'Sub-Admin'}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-zinc-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all duration-200 cursor-pointer"
          >
            <FaSignOutAlt />
            Log Out
          </button>
        </div>
      </aside>

      {/* 📱 Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/80 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-45 w-56 bg-zinc-900 p-5 flex flex-col justify-between md:hidden shadow-2xl border-r border-zinc-800"
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaShieldAlt className="text-red-500 text-xl" />
                    <span className="text-xs font-black text-white uppercase tracking-wider">Parth Admin</span>
                  </div>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-zinc-500 hover:text-white"
                  >
                    <FaTimes size={16} />
                  </button>
                </div>

                <nav className="space-y-1.5">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    let badgeCount = 0;
                    if (link.name === 'Bookings') badgeCount = pendingBookingsCount;
                    if (link.name === 'Messages') badgeCount = unreadContactsCount;

                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                          isActive 
                            ? 'bg-red-600 text-white' 
                            : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {link.icon}
                          {link.name}
                        </div>
                        {badgeCount > 0 && (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600 shadow-[0_0_8px_#ef4444]"></span>
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-zinc-800">
                {adminUser && (
                  <div className="flex items-center gap-3 px-2">
                    <div className="bg-red-500/10 p-2 rounded-xl text-red-400">
                      <FaUserCheck size={14} />
                    </div>
                     <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-white truncate">{adminUser.name}</span>
                      <span className="text-[10px] text-zinc-500 font-semibold uppercase">
                        {adminUser.adminType === 'super' ? 'Super Admin' : 'Sub-Admin'}
                      </span>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-zinc-400 hover:text-red-400 hover:bg-red-500/5 rounded-xl transition-all duration-200 cursor-pointer"
                >
                  <FaSignOutAlt />
                  Log Out
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 🖥️ Main Dashboard Content Area */}
      <main className="flex-grow p-4 sm:p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full relative z-10">
        {children}
      </main>

    </div>
  );
}
