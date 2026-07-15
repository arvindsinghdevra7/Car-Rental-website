import { Geist } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "ParthRental - Car Rental",
  description: "Best car rental service",
};

export const viewport = {
  themeColor: '#dc2626',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <BookingProvider>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
        </BookingProvider>
      </body>
    </html>
  );
}
