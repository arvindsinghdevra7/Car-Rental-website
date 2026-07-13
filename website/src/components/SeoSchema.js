export default async function SeoSchema({ schema }) {
  if (!schema) return null;

  const schemaTypes = Array.isArray(schema.schemaType)
    ? schema.schemaType
    : [schema.schemaType || 'WebPage'];

  const siteUrl = 'http://localhost:3000'; // Default frontend URL
  const targetSlug = schema.targetSlug === '/' ? '' : (schema.targetSlug || '');
  const pageUrl = `${siteUrl}${targetSlug}`;
  const companyName = "Parth Rental";
  const logoUrl = `${siteUrl}/logo.png`; // Placeholder for logo

  const graph = [];

  // Fetch dynamic office details from GlobalSettings API
  let globalData = null;
  try {
    const res = await fetch('http://localhost:5000/api/global', { next: { revalidate: 60 } });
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
      priceRange: '₹₹'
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
