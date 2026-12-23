import { AboutSection } from '@/features/about';
import { ContactSection } from '@/features/contact';
import { HomeSection } from '@/features/home';
import { ProjectsSection } from '@/features/projects';
import { SkillsSection } from '@/features/skills';

export default function HomePage() {
  return (
    <>
      <HomeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
