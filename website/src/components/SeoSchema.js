export default async function SeoSchema({ schema, vehicles = [] }) {
  if (!schema) return null;

  const schemaTypes = Array.isArray(schema.schemaType)
    ? schema.schemaType
    : [schema.schemaType || 'WebPage'];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com'; // Dynamic base site URL
  const targetSlug = schema.targetSlug === '/' ? '' : (schema.targetSlug || '');
  const pageUrl = `${siteUrl}${targetSlug}`;
  const companyName = "Parth Rental";
  const logoUrl = `${siteUrl}/logo.png`; // Placeholder for logo

  const graph = [];

  // Fetch dynamic office details from GlobalSettings API
  let globalData = null;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/global`, { cache: 'no-store' });
    if (res.ok) {
      globalData = await res.json();
    }
  } catch (err) {
    console.error('SeoSchema failed to fetch global settings:', err);
  }

  const phone = globalData?.phone || '+91 93523 35772';
  const email = globalData?.email || 'Parthrentalsudaipur@gmail.com';
  const rawAddress = globalData?.address || '6, Chittor Rd, Nakoda Nagar, Udaipur, Rajasthan 313001';

  // Extract Pincode if present (6 digits)
  let postalCode = '313001';
  let streetAddress = rawAddress;
  const pinMatch = rawAddress.match(/\b\d{6}\b/);
  if (pinMatch) {
    postalCode = pinMatch[0];
    streetAddress = rawAddress.replace(postalCode, '').trim().replace(/,\s*$/, '');
  }

  // 1. WebSite Entity
  if (schema.targetSlug === '/' || schemaTypes.includes('WebSite')) {
    graph.push({
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: companyName,
      publisher: { '@id': `${siteUrl}/#organization` }
    });
  }

  // 2. Organization / LocalBusiness (Auto Rental Agency is a specific type of LocalBusiness!)
  const hasLocalBusiness = schemaTypes.includes('LocalBusiness');
  if (schemaTypes.includes('Organization') || hasLocalBusiness) {
    graph.push({
      '@type': hasLocalBusiness ? 'AutoRental' : 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: companyName,
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl
      },
      image: logoUrl,
      telephone: phone,
      email: email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: streetAddress,
        addressLocality: 'Udaipur',
        addressRegion: 'Rajasthan',
        postalCode: postalCode,
        addressCountry: 'IN'
      },
      priceRange: '₹₹',
      // Add Customer Reviews & Aggregate Ratings to show star preview in search snippets
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '184'
      }
    });
  }

  // 3. PostalAddress Entity (independent structure if requested)
  if (schemaTypes.includes('PostalAddress') && !schemaTypes.includes('LocalBusiness') && !schemaTypes.includes('Organization')) {
    graph.push({
      '@type': 'PostalAddress',
      '@id': `${pageUrl}/#address`,
      streetAddress: streetAddress,
      addressLocality: 'Udaipur',
      addressRegion: 'Rajasthan',
      postalCode: postalCode,
      addressCountry: 'IN'
    });
  }

  // 4. Main WebPage Entity
  const pageTypes = schemaTypes.filter(t => ['WebPage', 'AboutPage', 'ContactPage'].includes(t));
  const mainPageType = pageTypes.length > 0 ? pageTypes[0] : 'WebPage';

  const pageEntity = {
    '@type': mainPageType,
    '@id': `${pageUrl}/#webpage`,
    url: pageUrl,
    name: schema.metaTitle || schema.title || '',
    description: schema.metaDescription || '',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` }
  };

  graph.push(pageEntity);

  // 5. BreadcrumbList
  if (schemaTypes.includes('BreadcrumbList')) {
    const paths = (schema.targetSlug || '').split('/').filter(Boolean);
    const itemListElement = paths.map((path, index) => {
      const pathUrl = `${siteUrl}/${paths.slice(0, index + 1).join('/')}`;
      return {
        '@type': 'ListItem',
        position: index + 2,
        name: path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' '),
        item: pathUrl
      };
    });

    // Add Home as first element
    itemListElement.unshift({
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteUrl
    });

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}/#breadcrumb`,
      itemListElement
    });
  }

  // 6. FAQPage Schema (Extracted from Faq.js, dynamically added to home page "/")
  if (schema.targetSlug === '/') {
    const faqItems = [
      {
        q: 'What documents do I need to rent a car or scooter?',
        a: 'You need a valid original Driving License (DL) and an original Government ID (Aadhaar Card, Passport, or Voter ID). We will verify the original documents at the time of vehicle pickup.'
      },
      {
        q: 'How does the security deposit work?',
        a: 'A fully refundable security deposit is collected at the time of delivery (starting from ₹3,000 depending on the vehicle category). The deposit is instantly refunded to your bank account or UPI when you return the vehicle in its original condition.'
      },
      {
        q: 'Are there any kilometer limits?',
        a: 'We offer flexible packages. Most of our standard rentals come with a daily kilometer limit. If you exceed the allowed kilometers, a nominal extra per-kilometer charge will be applied based on the car model. We also offer unlimited kilometer packages upon request.'
      },
      {
        q: 'Is fuel included in the rental price?',
        a: 'No, fuel is not included. The vehicle will be delivered with a specific fuel level (which will be noted during pickup). You are expected to return the vehicle with the exact same level of fuel.'
      },
      {
        q: 'Can I take the vehicle outside Udaipur or Rajasthan?',
        a: 'Yes, you can take our cars out of Udaipur for outstation trips. However, crossing state borders requires you to pay state entry taxes and tolls at the border, which are the responsibility of the renter. Please inform us of your route during booking.'
      },
      {
        q: 'Do you offer cars with a driver (Chauffeur service)?',
        a: 'Yes, we provide premium chauffeur-driven services. Our drivers are highly experienced, professional, and very familiar with all the tourist routes, hotels, and hidden gems in and around Rajasthan.'
      },
      {
        q: 'What is your cancellation and refund policy?',
        a: 'Cancellations made 24 hours before the scheduled trip are eligible for a full refund. Cancellations made within 24 hours of the pickup time may incur a small cancellation fee. Please contact our support team immediately if you need to change your plans.'
      }
    ];

    graph.push({
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: faqItems.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    });
  }

  // 7. Individual Car / Product Entities (Generates dynamic search indexes for cars & bikes)
  if (Array.isArray(vehicles) && vehicles.length > 0) {
    vehicles.forEach(vehicle => {
      graph.push({
        '@type': 'Car',
        '@id': `${siteUrl}/cars/#car-${vehicle._id}`,
        name: `${vehicle.brand} ${vehicle.model}`,
        image: `${siteUrl}${vehicle.image}`,
        description: `Rent self-drive ${vehicle.brand} ${vehicle.model} in Udaipur. Seating: ${vehicle.seats || 5}, Transmission: ${vehicle.transmission || 'Manual'}, Fuel: ${vehicle.fuel || 'Petrol'}.`,
        brand: {
          '@type': 'Brand',
          name: vehicle.brand
        },
        offers: {
          '@type': 'Offer',
          price: vehicle.pricePerDay,
          priceCurrency: 'INR',
          availability: vehicle.isAvailable ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: vehicle.pricePerDay,
            priceCurrency: 'INR',
            unitText: 'DAY'
          }
        },
        vehicleTransmission: vehicle.transmission || 'Manual',
        fuelType: vehicle.fuel || 'Petrol',
        seatingCapacity: vehicle.seats || 5
      });
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graph
  };

  return (
    <script
      id="page-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
