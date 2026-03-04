import { NavSection } from '@/components/sections/NavSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { WhatIDoSection } from '@/components/sections/WhatIDoSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/ui/Footer';

export default function Home() {
  return (
    <>
      <NavSection />
      <main>
        <HeroSection />
        <WhatIDoSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
