import { Geist } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import Script from "next/script";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: 'Parth Car Rental | Self Drive Cars & Bikes in Udaipur',
  },
  description: 'Premium self-drive car and bike rental in Udaipur. Book Mahindra Thar, Creta, Swift, Bullet, Activa at affordable rates. 24/7 roadside support.',
  keywords: ['car rental Udaipur', 'self drive car Udaipur', 'bike rental Udaipur', 'Thar rental Udaipur', 'Parth Car Rental'],
  authors: [{ name: 'Parth Car Rental', url: 'https://parthcarrental.com' }],
  creator: 'Parth Car Rental',
  metadataBase: new URL(
    (process.env.NODE_ENV === 'production' && (process.env.NEXT_PUBLIC_SITE_URL || '').includes('localhost'))
      ? 'https://parthcarrental.com'
      : (process.env.NEXT_PUBLIC_SITE_URL || 'https://parthcarrental.com')
  ),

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
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/icon.png',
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
    <html lang="en" suppressHydrationWarning>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-TB9J6BC5');
          `}
        </Script>
      <body className={geist.className} suppressHydrationWarning>
        <noscript
          dangerouslySetInnerHTML={{
            __html: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TB9J6BC5" height="0" width="0" style="display:none;visibility:hidden"></iframe>'
          }}
        />
        <BookingProvider>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
        </BookingProvider>
      </body>
    </html>
  );
}
