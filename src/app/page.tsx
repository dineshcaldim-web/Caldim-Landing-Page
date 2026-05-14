import Background3D from '@/components/Background3D';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import DigitalPlatform from '@/components/DigitalPlatform';
import CaseStudies from '@/components/CaseStudies';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* <Background3D /> */}
      <Hero />
      <Services />
      <DigitalPlatform />
      <CaseStudies />
      <Contact />
    </main>
  );
}









