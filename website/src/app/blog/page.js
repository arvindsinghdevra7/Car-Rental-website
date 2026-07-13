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

export default async function BlogPage() {
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Blog Page Hero Banner */}
        <BlogHero />

        {/* SECTION 2: Blog Posts Grid */}
        <BlogList />

        {/* SECTION 3: Newsletter Subscription CTA */}
        <BlogSubscribe />

      </main>
    </>
  );
}
