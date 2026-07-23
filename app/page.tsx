import HeroSection from '@/components/home/HeroSection';
import StatsStrip from '@/components/home/StatsStrip';
import DestinationsPreview from '@/components/home/DestinationsPreview';
import ExperiencesSection from '@/components/home/ExperiencesSection';
import GalleryPreview from '@/components/home/GalleryPreview';
import WhyCanadaSection from '@/components/home/WhyCanadaSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CurrencyWidget from '@/components/home/CurrencyWidget';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <DestinationsPreview />
      <ExperiencesSection />
      <GalleryPreview />
      <WhyCanadaSection />
      <CurrencyWidget />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
