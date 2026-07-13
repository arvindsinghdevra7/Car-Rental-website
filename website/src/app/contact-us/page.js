import ContactHero from '@/components/contact/ContactHero';
import ContactDetails from '@/components/contact/ContactDetails';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/contact-us';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function ContactUsPage() {
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Contact Hero Banner */}
        <ContactHero />

        {/* SECTION 2: Contact Form & Details with Map */}
        <ContactDetails />

      </main>
    </>
  );
}
