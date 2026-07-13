const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const SeoData = require('./src/models/SeoData');

dotenv.config();

const initialSeoData = [
  {
    targetSlug: '/',
    metaTitle: 'Parth Rental | Best Car & Bike Rental Services in Udaipur',
    metaDescription: 'Rent top spec luxury SUVs, self drive cars, hatchbacks, and premium motorbikes/scooters in Udaipur. Best rates, pristine fleet, and easy booking.',
    keywords: ['car rental Udaipur', 'self drive cars Udaipur', 'bike rent Udaipur', 'Thar rent Udaipur', 'Parth rental'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['WebSite', 'LocalBusiness', 'Organization', 'PostalAddress']
  },
  {
    targetSlug: '/about-us',
    metaTitle: 'About Us | Parth Rental Udaipur',
    metaDescription: 'Learn more about Parth Rental Udaipur. We provide premier self-drive luxury cars, hatchbacks, and two-wheelers for explorers and travelers in Udaipur.',
    keywords: ['about parth rental', 'car rental agency Udaipur', 'best travel rentals Udaipur'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['AboutPage', 'BreadcrumbList']
  },
  {
    targetSlug: '/contact-us',
    metaTitle: 'Contact Us | Parth Rental Udaipur',
    metaDescription: 'Get in touch with Parth Rental Udaipur. Contact us for direct car and bike bookings, queries, custom travel plans, and support in Udaipur.',
    keywords: ['contact parth rental', 'rent car Udaipur phone number', 'Udaipur car booking office'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['ContactPage', 'BreadcrumbList']
  },
  {
    targetSlug: '/cars',
    metaTitle: 'Our Fleet Showroom | Parth Rental Udaipur',
    metaDescription: 'Browse our extensive showroom of self-drive SUVs (Mahindra Thar, Fortuner), hatchbacks (Swift), and motorbikes (Bullet 350, Activa). Select and book instantly.',
    keywords: ['rent thar udaipur', 'rent bullet udaipur', 'scooty on rent udaipur', 'self drive fleet'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['WebPage', 'BreadcrumbList']
  },
  {
    targetSlug: '/services',
    metaTitle: 'Our Services | Parth Rental Udaipur',
    metaDescription: 'Explore services offered by Parth Rental: Self drive cars, wedding luxury rentals, local Udaipur tours, airport transfers, and short-term bike rentals.',
    keywords: ['self drive services Udaipur', 'wedding car rental Udaipur', 'Udaipur sightseeing packages'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['WebPage', 'BreadcrumbList', 'Service']
  },
  {
    targetSlug: '/blog',
    metaTitle: 'Udaipur Travel Blog & Riding Guides | Parth Rental',
    metaDescription: 'Read the latest road trip guides, historical highlights, narrow lane navigation tips, and best travel spots in Udaipur from Parth Rental guides.',
    keywords: ['udaipur travel blog', 'road trip guides rajasthan', 'riding tips udaipur'],
    indexNoindex: true,
    followNofollow: true,
    schemaType: ['WebPage', 'BreadcrumbList']
  }
];

const seedSeo = async () => {
  try {
    await connectDB();

    // Clear existing
    await SeoData.deleteMany({ targetSlug: { $in: initialSeoData.map(d => d.targetSlug) } });
    console.log('Cleared existing matching SEO profiles.');

    // Insert new
    await SeoData.insertMany(initialSeoData);
    console.log('Successfully seeded initial SEO configurations!');

    process.exit();
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedSeo();
