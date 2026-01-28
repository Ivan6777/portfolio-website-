import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecializationCards } from './components/SpecializationCards';
import { ProjectMasonry } from './components/ProjectMasonry';
import { TechStack } from './components/TechStack';
import { CaseStudy } from './components/CaseStudy';
import { Timeline } from './components/Timeline';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050505] via-[#0F1115] to-[#050505]">
      <Header />
      <main>
        <HeroSection />
        <SpecializationCards />
        <ProjectMasonry />
        <TechStack />
        <CaseStudy />
        <Timeline />
      </main>
      <Footer />
    </div>
  );
}
