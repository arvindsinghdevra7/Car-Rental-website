export async function fetchSeoData(slug) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/seo/public?slug=${encodeURIComponent(slug)}`, {
      cache: 'no-store'
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error('Error fetching SEO data for:', slug, err);
    return null;
  }
}

export function buildMetadata(seo, slug) {
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com';
  // Fallback to real domain if localhost leaks into production builds
  if (process.env.NODE_ENV === 'production' && siteUrl.includes('localhost')) {
    siteUrl = 'https://www.parthcarrental.com';
  }
  
  // Clean slug to prevent double slashes e.g. http://localhost:3000//about-us
  const cleanSlug = slug ? slug.replace(/^\/+/, '') : '';
  const canonicalUrl = cleanSlug ? `${siteUrl}/${cleanSlug}` : `${siteUrl}/`;

  if (!seo) {
    return {
      alternates: {
        canonical: canonicalUrl,
      }
    };
  }

  const title = seo.metaTitle || '';
  const description = seo.metaDescription || '';
  
  const keywords = Array.isArray(seo.keywords) ? seo.keywords.join(', ') : seo.keywords || '';

  // Process custom social preview image
  const defaultOgImage = `${siteUrl}/og-image.jpg`;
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
