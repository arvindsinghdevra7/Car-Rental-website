const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const SeoData = require('../src/models/SeoData');

async function seed() {
  const uri = process.env.MONGODB_URI;
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const entries = [
    {
      targetSlug: '/udaipur-airport-taxi',
      metaTitle: 'Udaipur Airport Taxi | Airport Cab Service - Parth Rental',
      metaDescription: 'Book reliable Udaipur airport taxi & cab services at Maharana Pratap Airport (UDR). Guaranteed on-time pickup, live flight tracking, and transparent fixed fares.',
      metaImage: '/og-image.jpg',
      keywords: [
        'Udaipur airport taxi',
        'airport cab Udaipur',
        'Maharana Pratap Airport taxi',
        'UDR airport cab',
        'airport pickup Udaipur',
        'airport to hotel transfer Udaipur',
        'Udaipur airport cab fare'
      ],
      indexNoindex: true,
      followNofollow: true,
      schemaType: ['Service', 'LocalBusiness', 'WebPage']
    },
    {
      targetSlug: '/wedding-car-rental-udaipur',
      metaTitle: 'Wedding Car Rental Udaipur | Baraat Fleet - Parth Rental',
      metaDescription: 'Book luxury wedding cars in Udaipur. Royal groom entry Mahindra Thar, Toyota Fortuner for Baraat, decorated bridal cars, and guest fleet for destination weddings.',
      metaImage: '/og-image.jpg',
      keywords: [
        'wedding car rental Udaipur',
        'Thar for wedding Udaipur',
        'baraat car booking Udaipur',
        'destination wedding transport Udaipur',
        'guest car fleet for wedding',
        'luxury wedding car rental'
      ],
      indexNoindex: true,
      followNofollow: true,
      schemaType: ['Service', 'LocalBusiness', 'WebPage']
    }
  ];

  for (const item of entries) {
    const updated = await SeoData.findOneAndUpdate(
      { targetSlug: item.targetSlug },
      item,
      { upsert: true, returnDocument: 'after', runValidators: true }
    );
    console.log('Upserted SEO config for:', updated.targetSlug);
  }

  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
