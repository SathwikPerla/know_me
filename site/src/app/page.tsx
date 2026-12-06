import { HomeHero } from '@/components/home-hero';
import { AboutSection } from '@/components/home/about-section';
import { WorkSection } from '@/components/home/work-section';
import { MoreBuildsSection } from '@/components/home/more-builds-section';
import { ContactSection } from '@/components/home/contact-section';

// No overflow-* classes on <main>: they would break the sticky case files.
export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <AboutSection />
      <WorkSection />
      <MoreBuildsSection />
      <ContactSection />
    </main>
  );
}
