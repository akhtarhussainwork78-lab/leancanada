import { QuoteModalProvider } from '@/context/QuoteModalContext';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import BeforeAfter from '@/components/BeforeAfter';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import PricingCalculator from '@/components/PricingCalculator';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import QuoteModal from '@/components/QuoteModal';
import MobileQuoteButton from '@/components/MobileQuoteButton';

function Page() {
  useRevealOnScroll();
  return (
    <div className="pb-20 md:pb-0">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <BeforeAfter />
        <Services />
        <HowItWorks />
        <PricingCalculator />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileQuoteButton />
      <QuoteModal />
    </div>
  );
}

export default function App() {
  return (
    <QuoteModalProvider>
      <Page />
    </QuoteModalProvider>
  );
}
