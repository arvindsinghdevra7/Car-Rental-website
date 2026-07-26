import { Geist } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: 'Parth Car Rental | Self Drive Cars & Bikes in Udaipur',
    template: '%s | Parth Car Rental',
  },
  description: 'Premium self-drive car and bike rental in Udaipur. Book Mahindra Thar, Creta, Swift, Bullet, Activa at affordable rates. 24/7 roadside support.',
  keywords: ['car rental Udaipur', 'self drive car Udaipur', 'bike rental Udaipur', 'Thar rental Udaipur', 'Parth Car Rental'],
  authors: [{ name: 'Parth Car Rental', url: 'https://www.parthcarrental.com' }],
  creator: 'Parth Car Rental',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com'),

  // Open Graph - WhatsApp, Facebook, LinkedIn preview
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Parth Car Rental',
    title: 'Parth Car Rental | Self Drive Cars & Bikes in Udaipur',
    description: 'Premium self-drive car and bike rental in Udaipur. Book Mahindra Thar, Creta, Swift, Bullet, Activa at affordable rates. 24/7 roadside support.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Parth Car Rental - Self Drive Cars & Bikes in Udaipur',
        type: 'image/jpeg',
      },
    ],
  },

  // Twitter Card preview
  twitter: {
    card: 'summary_large_image',
    title: 'Parth Car Rental | Self Drive Cars & Bikes in Udaipur',
    description: 'Premium self-drive car and bike rental in Udaipur. Book Mahindra Thar, Creta, Swift, Bullet, Activa at affordable rates.',
    images: ['/og-image.jpg'],
    creator: '@parthcarrental',
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
