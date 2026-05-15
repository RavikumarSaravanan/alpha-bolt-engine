import { lazy, Suspense } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';

const AboutSection = lazy(() => import('../components/AboutSection'));
const ServicesGrid = lazy(() => import('../components/ServicesGrid'));
const GalleryMasonry = lazy(() => import('../components/GalleryMasonry'));
const ContactSection = lazy(() => import('../components/ContactSection'));
const Footer = lazy(() => import('../components/Footer'));

function SectionFallback() {
  return (
    <div className="w-full py-32 flex items-center justify-center">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-[#EAC77F] animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-[#EAC77F] animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-[#EAC77F] animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main id="main-content">
        <div id="home">
          <HeroSection />
        </div>
        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ServicesGrid />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <GalleryMasonry />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Footer />
        </Suspense>
      </main>
      <FloatingWhatsAppButton />
    </div>
  );
}

export default LandingPage;
