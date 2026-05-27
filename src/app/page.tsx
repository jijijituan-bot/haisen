import Navigation from '@/components/Navigation';
import HeroSection from '@/components/sections/HeroSection';
import CompanySection from '@/components/sections/CompanySection';
import MarketSection from '@/components/sections/MarketSection';
import AudienceSection from '@/components/sections/AudienceSection';
import ValuesSection from '@/components/sections/ValuesSection';
import ProductsSection from '@/components/sections/ProductsSection';
import TechnologySection from '@/components/sections/TechnologySection';
import VisionSection from '@/components/sections/VisionSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CompanySection />
      <MarketSection />
      <AudienceSection />
      <ValuesSection />
      <ProductsSection />
      <TechnologySection />
      <VisionSection />
      <Footer />
    </div>
  );
}
