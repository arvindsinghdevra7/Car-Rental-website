import AboutHero from '@/components/about-us/AboutHero';
import OurStory from '@/components/about-us/OurStory';
import CoreValues from '@/components/about-us/CoreValues';
import AboutStats from '@/components/about-us/AboutStats';
import FounderMessage from '@/components/about-us/FounderMessage';
import AboutCta from '@/components/about-us/AboutCta';
import HomeBlogSection from '@/components/home/HomeBlogSection';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/about-us';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function AboutUsPage() {
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: About Hero Header */}
        <AboutHero />

        {/* SECTION 2: Our Story & Mission */}
        <OurStory />

        {/* SECTION 3: Core Values */}
        <CoreValues />

        {/* SECTION 4: Statistics */}
        <AboutStats />

        {/* SECTION 5: Founder's Message */}
        <FounderMessage />

        {/* SECTION 6: Latest Travel Guides & Blog */}
        <HomeBlogSection />

        {/* SECTION 7: Bottom Call to Action */}
        <AboutCta />

      </main>
    </>
  );
}
