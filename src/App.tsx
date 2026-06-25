import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import DemoGenerator from './components/DemoGenerator';
import Features from './components/Features';
import WhoIsItFor from './components/WhoIsItFor';
import Technology from './components/Technology';
import WorkflowSection from './components/WorkflowSection';
import WhyUsSection from './components/WhyUsSection';
import PricingSection from './components/PricingSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import SampleVideosModal from './components/SampleVideosModal';
import { Language } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [isSamplesOpen, setIsSamplesOpen] = useState<boolean>(false);

  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo-generator');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSampleStory = (id: string) => {
    // We can scroll to the demo sandbox and trigger a key update to force preset focus if we want,
    // but scrolling down directly is excellent and highly satisfying!
    scrollToDemo();
  };

  return (
    <div className="min-h-screen bg-bento-bg text-bento-navy font-sans selection:bg-bento-teal/20 selection:text-bento-navy overflow-x-hidden p-3 sm:p-6 flex flex-col gap-4 sm:gap-6">
      {/* Header Navigation */}
      <Header
        lang={lang}
        setLang={setLang}
        onScrollToDemo={scrollToDemo}
      />

      {/* Main Sections */}
      <main className="flex flex-col gap-4 sm:gap-6">
        {/* 1. Hero Section */}
        <Hero
          lang={lang}
          onScrollToDemo={scrollToDemo}
          onOpenSamples={() => setIsSamplesOpen(true)}
        />

        {/* 2. Problem Section */}
        <ProblemSection lang={lang} />

        {/* 3. Solution Section */}
        <SolutionSection lang={lang} />

        {/* 4. Demo Sandbox Section */}
        <DemoGenerator lang={lang} />

        {/* 5. Highlighted Features */}
        <Features lang={lang} />

        {/* 6. Who is it For Section */}
        <WhoIsItFor lang={lang} />

        {/* 7. Technology & Analytics Section */}
        <Technology lang={lang} />

        {/* 8. Workflow & Personalization Pipeline */}
        <WorkflowSection lang={lang} />

        {/* 9. Competitive Advantage (Why Us) */}
        <WhyUsSection lang={lang} />

        {/* 10. Service Pricing Tiers */}
        <PricingSection
          lang={lang}
          onScrollToDemo={scrollToDemo}
        />

        {/* 11. Final Conversion CTA */}
        <FinalCTASection
          lang={lang}
          onScrollToDemo={scrollToDemo}
          onOpenSamples={() => setIsSamplesOpen(true)}
        />
      </main>

      {/* Footer & COPPA Disclaimers */}
      <Footer lang={lang} />

      {/* Interactive Samples Dialog Modal Overlay */}
      {isSamplesOpen && (
        <SampleVideosModal
          lang={lang}
          onClose={() => setIsSamplesOpen(false)}
          onSelectStory={handleSelectSampleStory}
        />
      )}
    </div>
  );
}
