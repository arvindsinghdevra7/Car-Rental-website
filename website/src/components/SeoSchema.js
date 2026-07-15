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

  const phone = globalData?.phone || '+91 86192 21676';
  const email = globalData?.email || 'info@parthcarrental.com';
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
        q: 'What documents are required to rent a car?',
        a: 'A valid Driving License (DL) and a Government ID (Aadhaar Card, Passport, or Voter ID) are required to book and pick up the vehicle.'
      },
      {
        q: 'Is there a security deposit?',
        a: 'Yes, a fully refundable security deposit starting from ₹3,000 is collected at the time of vehicle delivery. It is returned immediately upon car return after checking for any damages.'
      },
      {
        q: 'Can I request a booking extension?',
        a: 'Absolutely! You can extend your rental duration by contacting our support team at least 4 hours prior to your scheduled return time. Extension is subject to vehicle availability.'
      },
      {
        q: 'Is fuel included in the rental price?',
        a: 'No, fuel is not included in the base rental price. We deliver the vehicle with a certain level of fuel, and we request that you return the car with the same fuel level.'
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
