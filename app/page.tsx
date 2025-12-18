import { AutomationShowcase } from '@/components/AutomationShowcase';
import { CallToAction } from '@/components/CallToAction';
import { Faq } from '@/components/Faq';
import { FeatureGrid } from '@/components/FeatureGrid';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { NavBar } from '@/components/NavBar';
import { PricingPlans } from '@/components/PricingPlans';
import { Stats } from '@/components/Stats';
import { Testimonials } from '@/components/Testimonials';

export default function Page() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Stats />
        <FeatureGrid />
        <AutomationShowcase />
        <PricingPlans />
        <Testimonials />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
