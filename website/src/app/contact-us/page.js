'use client';

import ContactHero from '@/components/contact/ContactHero';
import ContactDetails from '@/components/contact/ContactDetails';

export default function ContactUsPage() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
      
      {/* SECTION 1: Contact Hero Banner */}
      <ContactHero />

      {/* SECTION 2: Contact Form & Details with Map */}
      <ContactDetails />

    </main>
  );
}
