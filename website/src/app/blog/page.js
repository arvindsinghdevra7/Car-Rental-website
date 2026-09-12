import BlogHero from '@/components/blog/BlogHero';
import BlogList from '@/components/blog/BlogList';
import BlogSubscribe from '@/components/blog/BlogSubscribe';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/blog';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

// Fetch published blogs list server-side
async function fetchServerBlogs() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/public`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching blogs server-side:', err);
    return [];
  }
}

export default async function BlogPage() {
  // Fetch SEO data and live blog posts concurrently
  const [seoData, blogs] = await Promise.all([
    fetchSeoData(SLUG),
    fetchServerBlogs()
  ]);

  // Pre-format the publishedDate on the server-side to prevent hydration mismatch
  const formattedBlogs = blogs.map(blog => {
    const rawDate = blog.scheduledAt || blog.publishedDate;
    return {
      ...blog,
      formattedDate: rawDate ? new Date(rawDate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }) : ''
    };
  });

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Blog Page Hero Banner */}
        <BlogHero />

        {/* SECTION 2: Blog Posts Grid with preloaded database data */}
        <BlogList initialBlogs={formattedBlogs} />

        {/* SECTION 3: Newsletter Subscription CTA */}
        <BlogSubscribe />

      </main>
    </>
  );
}
