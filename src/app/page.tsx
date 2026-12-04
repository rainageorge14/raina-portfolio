import { HeroEntrance } from '@/components/animations/HeroEntrance';
import { Navbar } from '@/components/layout/Navbar';
import { HeroPortrait } from '@/components/sections/HeroPortrait';
import { HeroSection } from '@/components/sections/HeroSection';
import { UpcomingSections } from '@/components/sections/UpcomingSections';

export default function HomePage() {
  return (
    <HeroEntrance>
      <div id="top" className="min-h-svh bg-ivory text-foreground">
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <HeroSection portrait={<HeroPortrait />} />
          <UpcomingSections />
        </main>
      </div>
    </HeroEntrance>
  );
}
