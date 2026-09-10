export default async function sitemap() {
  let baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com';
  if (process.env.NODE_ENV === 'production' && baseUrl.includes('localhost')) {
    baseUrl = 'https://www.parthcarrental.com';
  }
  const apiUrl = process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Live blogs fetch from database
  let blogs = [];
  try {
    const res = await fetch(`${apiUrl}/blogs/public`, {
      next: { revalidate: 3600 } // Revalidate every hour
    });
    if (res.ok) {
      blogs = await res.json();
    }
  } catch (err) {
    console.error('Sitemap: Could not fetch blogs from API:', err.message);
  }

  // Static pages
  const staticPages = [
    { route: '', priority: 1.0, changeFreq: 'daily' },
    { route: '/about-us', priority: 0.9, changeFreq: 'monthly' },
    { route: '/services', priority: 0.8, changeFreq: 'monthly' },
    { route: '/udaipur-airport-taxi', priority: 0.9, changeFreq: 'weekly' },
    { route: '/wedding-car-rental-udaipur', priority: 0.9, changeFreq: 'weekly' },
    { route: '/tours', priority: 0.9, changeFreq: 'weekly' },
    { route: '/tour-packages', priority: 0.9, changeFreq: 'weekly' },
    { route: '/cars', priority: 0.9, changeFreq: 'weekly' },
    { route: '/contact-us', priority: 0.7, changeFreq: 'monthly' },
    { route: '/blog', priority: 0.8, changeFreq: 'weekly' },
    { route: '/privacy-policy', priority: 0.3, changeFreq: 'yearly' },
    { route: '/terms-and-conditions', priority: 0.3, changeFreq: 'yearly' },
  ];

  const staticUrls = staticPages.map(({ route, priority, changeFreq }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: changeFreq,
    priority,
  }));

  // Dynamic blog pages from database
  const blogUrls = blogs.map((post) => ({
    url: `${baseUrl}/blog/${post.slug || post._id}`,
    lastModified: new Date(post.updatedAt || post.createdAt || new Date()),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Fetch tours from database
  let tours = [];
  try {
    const res = await fetch(`${apiUrl}/tours`, {
      next: { revalidate: 3600 }
    });
    if (res.ok) {
      tours = await res.json();
    }
  } catch (err) {
    console.error('Sitemap: Could not fetch tours from API:', err.message);
  }

  // Dynamic tour pages from database
  const tourUrls = tours.map((tour) => ({
    url: `${baseUrl}/tours/${tour.slug || tour._id}`,
    lastModified: new Date(tour.updatedAt || tour.createdAt || new Date()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Fetch tour packages from database
  let tourPackages = [];
  try {
    const res = await fetch(`${apiUrl}/tour-packages`, {
      next: { revalidate: 3600 }
    });
    if (res.ok) {
      tourPackages = await res.json();
    }
  } catch (err) {
    console.error('Sitemap: Could not fetch tour packages from API:', err.message);
  }

  // Dynamic tour package pages from database
  const tourPackageUrls = tourPackages.map((pkg) => ({
    url: `${baseUrl}/tour-packages/${pkg.slug || pkg._id}`,
    lastModified: new Date(pkg.updatedAt || pkg.createdAt || new Date()),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticUrls, ...blogUrls, ...tourUrls, ...tourPackageUrls];
}

