import { useEffect } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';
import { scrollToId } from './utils/scrollToHash';

export default function App() {
  // On load/refresh with a hash already in the URL (e.g. /#contact), the browser's
  // native anchor jump fires before React has mounted and laid out the page, landing
  // on the wrong spot. Re-run the scroll once mounted so the hash target is honored.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => scrollToId(hash, 'auto'));
    });
  }, []);

  return (
    <div
      className="font-kanit"
      style={{ background: '#0C0C0C', overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}
    >
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
