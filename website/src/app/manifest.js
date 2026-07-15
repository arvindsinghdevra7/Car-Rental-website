export default function manifest() {
  return {
    name: 'Parth Car Rental - Self Drive Cars & Bikes in Udaipur',
    short_name: 'ParthRental',
    description: 'Premium self-drive car and bike rental in Udaipur. Book Thar, Creta, Swift, Bullet and more at affordable rates.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f1115',
    theme_color: '#dc2626',
    orientation: 'portrait',
    scope: '/',
    lang: 'en',
    categories: ['travel', 'transportation', 'business'],
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    shortcuts: [
      {
        name: 'Book a Car',
        short_name: 'Book Now',
        description: 'Instantly book a self-drive car in Udaipur',
        url: '/cars',
        icons: [{ src: '/ParthCarRental_logo_v2.png', sizes: '96x96' }],
      },
      {
        name: 'Contact Us',
        short_name: 'Contact',
        description: 'Get in touch with Parth Rental',
        url: '/contact-us',
        icons: [{ src: '/ParthCarRental_logo_v2.png', sizes: '96x96' }],
      },
    ],
  };
}
