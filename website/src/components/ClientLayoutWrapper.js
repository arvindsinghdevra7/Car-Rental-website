'use client';

import { usePathname } from 'next/navigation';
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check if current route is under the admin section
  const isAdminRoute = pathname ? pathname.startsWith('/admin') : false;

  // Check if current route is the sitemap HTML page (standalone - no navbar/footer needed)
  const isSitemapPage = pathname === '/sitemap-html';

  // If it is an admin or sitemap route, do not render public TopBar, Navbar, Footer or WhatsApp button
  if (isAdminRoute || isSitemapPage) {
    return <>{children}</>;
  }

  // Render client-facing components on public pages
  return (
    <>
      <TopBar />
      <div className="relative">
        <Navbar />
        {children}
      </div>
      <Footer />
      <BookingModal />
      <WhatsAppButton />
    </>
  );
}
