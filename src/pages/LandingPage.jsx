import ClosingCtaSection from '../components/landing/ClosingCtaSection.jsx';
import FaqSection from '../components/landing/FaqSection.jsx';
import Footer from '../components/landing/Footer.jsx';
import Header from '../components/landing/Header.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import HowItWorksSection from '../components/landing/HowItWorksSection.jsx';
import LearningStylesSection from '../components/landing/LearningStylesSection.jsx';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorksSection />
        <LearningStylesSection />
        <FaqSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </div>
  );
}