import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { GitHubSection } from '@/components/sections/GitHubSection';
import { Experience } from '@/components/sections/Experience';
import { ArchitectureExplorer } from '@/components/sections/ArchitectureExplorer';
import { Blog } from '@/components/sections/Blog';
import { Contact } from '@/components/sections/Contact';

export function Home({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  return (
    <>
      <Hero onOpenTerminal={onOpenTerminal} />
      <About />
      <Skills />
      <Projects />
      <GitHubSection />
      <Experience />
      <ArchitectureExplorer />
      <Blog />
      <Contact />
    </>
  );
}
