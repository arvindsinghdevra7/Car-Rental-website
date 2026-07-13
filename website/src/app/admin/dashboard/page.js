'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaCar, 
  FaClock, 
  FaRupeeSign, 
  FaArrowRight,
  FaCheckCircle,
  FaTimesCircle
} from 'react-icons/fa';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalCars: 0,
    pendingBookings: 0,
    totalRevenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        // Fetch bookings
        const bookingsRes = await fetch('http://localhost:5000/api/bookings', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        // Fetch cars
        const carsRes = await fetch('http://localhost:5000/api/cars');

        if (!bookingsRes.ok || !carsRes.ok) {
          throw new Error('API communication error');
        }

        const bookingsData = await bookingsRes.json();
        const carsData = await carsRes.json();

        // Calculate dynamic dashboard stats
        const totalBookings = bookingsData.length;
        const totalCars = carsData.length;
        const pendingBookings = bookingsData.filter(b => b.status === 'pending').length;
        const totalRevenue = bookingsData
          .filter(b => b.status === 'confirmed')
          .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

        setStats({ totalBookings, totalCars, pendingBookings, totalRevenue });
        
        // Get recent 5 bookings
        const sorted = [...bookingsData].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setRecentBookings(sorted.slice(0, 5));
        setIsLive(true);

      } catch (err) {
        console.warn('Backend offline, loading mock dashboard details...');
        // Mock fallback data for design review
        setStats({
          totalBookings: 24,
          totalCars: 8,
          pendingBookings: 3,
          totalRevenue: 48500
        });
        setRecentBookings([
          {
            _id: 'mock1',
            customerName: 'Aman Sharma',
            customerPhone: '9876543210',
            startDate: new Date(),
            endDate: new Date(Date.now() + 86400000 * 2),
            totalPrice: 9000,
            status: 'confirmed',
            car: { brand: 'Mahindra', model: 'Thar' }
          },
          {
            _id: 'mock2',
            customerName: 'Vikram Singh',
            customerPhone: '8877665544',
            startDate: new Date(),
            endDate: new Date(Date.now() + 86400000),
            totalPrice: 2200,
            status: 'pending',
            car: { brand: 'Hyundai', model: 'Creta' }
          },
          {
            _id: 'mock3',
            customerName: 'Rahul Verma',
            customerPhone: '9988776655',
            startDate: new Date(),
            endDate: new Date(Date.now() + 86400000),
            totalPrice: 700,
            status: 'pending',
            car: { brand: 'Royal Enfield', model: 'Bullet 350' }
          },
          {
            _id: 'mock4',
            customerName: 'Priya Joshi',
            customerPhone: '7766554433',
            startDate: new Date(),
            endDate: new Date(Date.now() + 86400000 * 3),
            totalPrice: 4500,
            status: 'cancelled',
            car: { brand: 'Maruti Suzuki', model: 'Swift' }
          }
        ]);
        setIsLive(false);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center gap-3">
        <div className="w-8 h-8 border-3 border-red-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Loading overview...</p>
      </div>
    );
  }

  const statCards = [
    { title: 'Total Bookings', value: stats.totalBookings, icon: <FaCalendarAlt />, color: 'text-blue-500 bg-blue-500/10 border-blue-500/10' },
    { title: 'Active Fleet', value: stats.totalCars, icon: <FaCar />, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/10' },
    { title: 'Pending Approval', value: stats.pendingBookings, icon: <FaClock />, color: 'text-amber-500 bg-amber-500/10 border-amber-500/10' },
    { title: 'Total Earnings', value: `₹${stats.totalRevenue.toLocaleString('en-IN')}`, icon: <FaRupeeSign />, color: 'text-red-500 bg-red-500/10 border-red-500/10' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Welcome header block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Overview Dashboard</h1>
          <p className="text-zinc-500 text-xs sm:text-sm font-medium mt-1">Real-time status monitor of your booking system.</p>
        </div>
        
        {/* API connection status pill */}
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border ${
          isLive 
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
          {isLive ? 'Database Live Connected' : 'Database Offline Mode (Demo)'}
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className={`bg-zinc-900 border rounded-2xl p-5 flex items-center justify-between shadow-lg ${card.color.split(' ')[2] || 'border-zinc-800'}`}
          >
            <div className="space-y-1">
              <span className="text-zinc-500 text-xs font-bold uppercase tracking-wider">{card.title}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{card.value}</h3>
            </div>
            <div className={`p-4 rounded-xl text-xl ${card.color.split(' ')[0]} ${card.color.split(' ')[1]}`}>
              {card.icon}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Bookings and Quick Actions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Table Column */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="text-base sm:text-lg font-extrabold text-white">Recent Reservation Queries</h3>
            <Link 
              href="/admin/dashboard/bookings" 
              className="text-xs font-bold text-red-500 hover:text-red-400 flex items-center gap-1.5 transition-colors"
            >
              View All <FaArrowRight size={10} />
            </Link>
          </div>

          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3.5 pl-2">Customer</th>
                  <th className="pb-3.5">Vehicle Choice</th>
                  <th className="pb-3.5">Dates Duration</th>
                  <th className="pb-3.5">Est. Price</th>
                  <th className="pb-3.5 pr-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-semibold text-zinc-300">
                {recentBookings.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-zinc-500">No booking requests found.</td>
                  </tr>
                ) : (
                  recentBookings.map((b) => (
                    <tr key={b._id} className="hover:bg-zinc-800/20 transition-colors">
                      <td className="py-3.5 pl-2">
                        <div className="flex flex-col">
                          <span className="font-extrabold text-white text-xs sm:text-sm">{b.customerName}</span>
                          <span className="text-[10px] text-zinc-500 mt-0.5">{b.customerPhone}</span>
                        </div>
                      </td>
                      <td className="py-3.5 text-zinc-200">
                        {b.car ? `${b.car.brand} ${b.car.model}` : 'Generic Vehicle'}
                      </td>
                      <td className="py-3.5 text-zinc-400 text-[11px] sm:text-xs">
                        {new Date(b.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(b.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </td>
                      <td className="py-3.5 text-white font-extrabold">
                        ₹{(b.totalPrice || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 pr-2 text-right">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase border ${
                          b.status === 'confirmed' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : b.status === 'cancelled'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        }`}>
                          {b.status === 'confirmed' ? <FaCheckCircle size={8} /> : b.status === 'cancelled' ? <FaTimesCircle size={8} /> : <FaClock size={8} />}
                          {b.status === 'confirmed' ? 'Confirmed' : b.status === 'cancelled' ? 'Cancelled' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions Column */}
        <div className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <h3 className="text-base sm:text-lg font-extrabold text-white">System Actions</h3>
          <p className="text-zinc-500 text-xs leading-relaxed">Instantly jump to configurations panels or database lists controllers.</p>
          
          <div className="flex flex-col gap-2.5 pt-2">
            <Link 
              href="/admin/dashboard/bookings" 
              className="flex items-center justify-between w-full bg-zinc-950 border border-zinc-800 hover:border-red-600 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-zinc-300 hover:text-white transition-all"
            >
              <span>Manage Client Queries</span>
              <FaArrowRight className="text-zinc-500 text-xs" />
            </Link>

            <Link 
              href="/admin/dashboard/vehicles" 
              className="flex items-center justify-between w-full bg-zinc-950 border border-zinc-800 hover:border-red-600 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-zinc-300 hover:text-white transition-all"
            >
              <span>Manage Showroom Fleet</span>
              <FaArrowRight className="text-zinc-500 text-xs" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
