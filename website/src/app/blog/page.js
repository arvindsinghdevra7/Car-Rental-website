'use client';

import BlogHero from '@/components/blog/BlogHero';
import BlogList from '@/components/blog/BlogList';
import BlogSubscribe from '@/components/blog/BlogSubscribe';

export default function BlogPage() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
      
      {/* SECTION 1: Blog Page Hero Banner */}
      <BlogHero />

      {/* SECTION 2: Blog Posts Grid */}
      <BlogList />

      {/* SECTION 3: Newsletter Subscription CTA */}
      <BlogSubscribe />

    </main>
  );
}
