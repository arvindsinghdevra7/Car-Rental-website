import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blogData';
import BlogPostClient from '@/components/blog/BlogPostClient';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id, 10);
  const post = BLOG_POSTS.find((p) => p.id === postId);

  if (!post) {
    return {
      title: 'Article Not Found | Parth Rental Udaipur',
      description: 'The requested blog post was not found.'
    };
  }

  return {
    title: `${post.title} | Parth Rental Udaipur`,
    description: post.introduction.slice(0, 155) + '...',
    openGraph: {
      title: post.title,
      description: post.introduction,
      type: 'article',
      publishedTime: post.date,
      images: [{ url: post.image }]
    }
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id, 10);
  const post = BLOG_POSTS.find((p) => p.id === postId);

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
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.id}`
    },
    headline: post.title,
    description: post.introduction,
    image: `${siteUrl}${post.image}`,
    datePublished: new Date().toISOString(), // Mock published date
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
