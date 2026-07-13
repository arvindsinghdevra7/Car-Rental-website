import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/context/BookingContext";
import BookingModal from "@/components/BookingModal";
import WhatsAppButton from "@/components/WhatsAppButton";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "ParthRental - Car Rental",
  description: "Best car rental service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <BookingProvider>
          <TopBar />
          <div className="relative">
            <Navbar />
            {children}
          </div>
          <Footer />
          <BookingModal />
          <WhatsAppButton />
        </BookingProvider>
      </body>
    </html>
  );
}
