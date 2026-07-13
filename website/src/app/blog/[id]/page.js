import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blogData';
import BlogPostClient from '@/components/blog/BlogPostClient';

// Helper to fetch live published article details by slug
async function fetchServerBlogDetails(slug) {
  try {
    const res = await fetch(`http://localhost:5000/api/blogs/public/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 }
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
    const title = dbPost.metaTitle || `${dbPost.blogTitle} | Parth Rental Udaipur`;
    const description = dbPost.metaDescription || dbPost.subtitle || '';
    const keywords = Array.isArray(dbPost.keywords) ? dbPost.keywords.join(', ') : '';
    const cleanImage = dbPost.featureImage.startsWith('http') ? dbPost.featureImage : `${siteUrl}${dbPost.featureImage}`;

    return {
      title,
      description,
      keywords,
      robots: {
        index: dbPost.indexNoindex !== false,
        follow: dbPost.followNofollow !== false,
        'max-snippet': -1,
        'max-video-preview': -1,
        'max-image-preview': 'large'
      },
      alternates: {
        canonical: `${siteUrl}/blog/${dbPost.slug}`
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

  // Fallback to static mockup posts
  const postId = parseInt(slugOrId, 10);
  const staticPost = BLOG_POSTS.find((p) => p.id === postId);

  if (!staticPost) {
    return {
      title: 'Article Not Found | Parth Rental Udaipur',
      description: 'The requested blog post was not found.'
    };
  }

  return {
    title: `${staticPost.title} | Parth Rental Udaipur`,
    description: staticPost.introduction.slice(0, 155) + '...',
    alternates: {
      canonical: `${siteUrl}/blog/${staticPost.id}`
    },
    openGraph: {
      title: staticPost.title,
      description: staticPost.introduction,
      type: 'article',
      publishedTime: staticPost.date,
      images: [{ url: `${siteUrl}${staticPost.image}` }]
    }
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
  } else {
    // Fallback to static mockup posts
    const postId = parseInt(slugOrId, 10);
    const staticPost = BLOG_POSTS.find((p) => p.id === postId);
    if (staticPost) {
      post = staticPost;
    }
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
    }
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
