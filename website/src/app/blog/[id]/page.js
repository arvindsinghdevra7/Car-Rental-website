import Link from 'next/link';
import BlogPostClient from '@/components/blog/BlogPostClient';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';

// Helper to fetch live published article details by slug
async function fetchServerBlogDetails(slug) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/public/${encodeURIComponent(slug)}`, {
      cache: 'no-store'
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error('Error fetching blog details server-side for slug:', slug, err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slugOrId = resolvedParams.id;
  
  // Try to load database article details
  const dbPost = await fetchServerBlogDetails(slugOrId);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com';

  if (dbPost) {
    const pathSlug = `/blog/${dbPost.slug}`;
    
    // Check if there is a custom SEO override for this specific path in the SEO Manager
    const customSeo = await fetchSeoData(pathSlug);
    if (customSeo && customSeo.metaTitle) {
      return buildMetadata(customSeo, pathSlug);
    }

    // Otherwise, generate metadata using blog-level SEO fields or dynamic fallbacks
    const title = dbPost.metaTitle || `${dbPost.blogTitle} | Parth Rental Udaipur`;
    const description = dbPost.metaDescription || dbPost.subtitle || '';
    const cleanImage = dbPost.featureImage.startsWith('http') ? dbPost.featureImage : `${siteUrl}${dbPost.featureImage}`;
    const keywords = Array.isArray(dbPost.keywords) && dbPost.keywords.length > 0
      ? dbPost.keywords.join(', ')
      : 'car rental Udaipur, self drive car Udaipur, parth car rental, travel Udaipur';

    const robots = {
      index: dbPost.indexNoindex !== false,
      follow: dbPost.followNofollow !== false,
      'max-snippet': -1,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      googleBot: {
        index: dbPost.indexNoindex !== false,
        follow: dbPost.followNofollow !== false,
        'max-snippet': -1,
        'max-video-preview': -1,
        'max-image-preview': 'large',
      }
    };

    return {
      title,
      description,
      keywords,
      robots,
      alternates: {
        canonical: `${siteUrl}${pathSlug}`
      },
      openGraph: {
        title,
        description,
        type: 'article',
        publishedTime: dbPost.publishedDate,
        images: [{ url: cleanImage }]
      }
    };
  }

  return {
    title: 'Article Not Found | Parth Rental Udaipur',
    description: 'The requested blog post was not found.'
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const slugOrId = resolvedParams.id;

  // Try to load database article details
  const dbPost = await fetchServerBlogDetails(slugOrId);
  let post = null;

  if (dbPost) {
    // Map database model format to BlogPostClient expectations
    post = {
      id: dbPost._id,
      slug: dbPost.slug,
      title: dbPost.blogTitle,
      category: dbPost.category,
      image: dbPost.featureImage,
      date: new Date(dbPost.publishedDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      readTime: '5 min read',
      introduction: dbPost.subtitle,
      blogContent: dbPost.blogContent // Pass rich HTML directly
    };
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fbfbfa] text-zinc-950 px-4">
        <h1 className="text-2xl font-bold text-red-600">Article Not Found</h1>
        <p className="text-zinc-500 mt-2">The blog post you are looking for does not exist or was moved.</p>
        <Link href="/blog" className="mt-6 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2.5 rounded-lg transition-all duration-300 text-sm shadow-md hover:shadow-red-600/10">
          Back to Travel Blog
        </Link>
      </div>
    );
  }

  // Generate dynamic JSON-LD BlogPosting schema
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.parthcarrental.com';
  const postUrl = post.slug ? `${siteUrl}/blog/${post.slug}` : `${siteUrl}/blog/${post.id}`;
  const imageUrl = post.image.startsWith('http') ? post.image : `${siteUrl}${post.image}`;

  // Get keywords dynamically for JSON-LD schema
  const schemaKeywords = dbPost && Array.isArray(dbPost.keywords) && dbPost.keywords.length > 0
    ? dbPost.keywords.join(', ')
    : 'car rental Udaipur, self drive car Udaipur, parth car rental, travel Udaipur';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl
    },
    headline: post.title,
    description: post.introduction || '',
    image: imageUrl,
    datePublished: dbPost ? dbPost.publishedDate : new Date().toISOString(),
    author: {
      '@type': 'Organization',
      name: 'Parth Rental'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Parth Rental',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`
      }
    },
    keywords: schemaKeywords
  };

  return (
    <>
      <script
        id="blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}
