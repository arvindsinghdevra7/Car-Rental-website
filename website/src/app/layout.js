import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "ParthRental - Car Rental",
  description: "Best car rental service",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <TopBar />
        <div className="relative">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
