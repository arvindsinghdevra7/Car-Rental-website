export async function fetchSeoData(slug) {
  try {
    // Call public endpoint with URL encoded target slug
    const res = await fetch(`http://localhost:5000/api/seo/public?slug=${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 } // Revalidate cache every 60 seconds
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error('Error fetching SEO data for:', slug, err);
    return null;
  }
}

export function buildMetadata(seo, slug) {
  if (!seo) return {};

  const title = seo.metaTitle || 'Parth Rental | Best Car & Bike Rental in Udaipur';
  const description = seo.metaDescription || 'Rent self drive cars, luxury SUVs, and motorbikes in Udaipur at affordable rates.';
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com'; // Dynamic base site URL
  
  // Clean slug to prevent double slashes e.g. http://localhost:3000//about-us
  const cleanSlug = slug ? slug.replace(/^\/+/, '') : '';
  const canonicalUrl = cleanSlug ? `${siteUrl}/${cleanSlug}` : `${siteUrl}/`;
  
  const keywords = Array.isArray(seo.keywords) ? seo.keywords.join(', ') : seo.keywords || '';

  // Process custom social preview image
  const defaultOgImage = `${siteUrl}/og-image.png`;
  const ogImage = seo.metaImage
    ? (seo.metaImage.startsWith('http') ? seo.metaImage : `${siteUrl}${seo.metaImage.startsWith('/') ? '' : '/'}${seo.metaImage}`)
    : defaultOgImage;

  return {
    title,
    description,
    keywords,
    robots: {
      index: seo.indexNoindex !== false,
      follow: seo.followNofollow !== false,
      'max-snippet': -1,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      googleBot: {
        index: seo.indexNoindex !== false,
        follow: seo.followNofollow !== false,
        'max-snippet': -1,
        'max-video-preview': -1,
        'max-image-preview': 'large',
      }
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'Parth Rental',
      type: 'website',
      images: [
        {
          url: ogImage,
          alt: title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    }
  };
}
