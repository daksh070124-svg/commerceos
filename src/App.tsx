import { useLenis } from '@/hooks/useLenis';
import Preloader from '@/components/layout/Preloader';
import CustomCursor from '@/components/layout/CustomCursor';
import BackToTop from '@/components/layout/BackToTop';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Features from '@/components/sections/Features';
import DashboardPreview from '@/components/sections/DashboardPreview';
import Pricing from '@/components/sections/Pricing';

export default function App() {
  useLenis();

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Header />
      <main className="relative">
        <Hero />
        <About />
        <Features />
        <DashboardPreview />
        <Pricing />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
