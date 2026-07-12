'use client';

import AboutHero from '@/components/about-us/AboutHero';
import OurStory from '@/components/about-us/OurStory';
import CoreValues from '@/components/about-us/CoreValues';
import AboutStats from '@/components/about-us/AboutStats';
import FounderMessage from '@/components/about-us/FounderMessage';
import AboutCta from '@/components/about-us/AboutCta';

export default function AboutUsPage() {
  return (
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

      {/* SECTION 6: Bottom Call to Action */}
      <AboutCta />

    </main>
  );
}
