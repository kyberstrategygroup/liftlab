import React, { useState } from 'react';
import HeroSection from '@/components/home/HeroSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import SoloMembershipsSection from '@/components/home/SoloMembershipsSection';
import WhyLiftLabSection from '@/components/home/WhyLiftLabSection';
import ChallengeModal from '@/components/challenge/ChallengeModal';
import OrderedSections, { CustomSections } from '@/components/site/PageSections';

export default function Home() {
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);

  return (
    <div>
      <OrderedSections
        pageId="Home"
        registry={{
          hero: <HeroSection onOpenChallenge={() => setIsChallengeModalOpen(true)} />,
          why: <WhyLiftLabSection />,
          testimonials: <TestimonialsSection />,
          training: <SoloMembershipsSection />
        }}
      />
      <CustomSections pageId="Home" />
      <ChallengeModal
        isOpen={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
      />
    </div>
  );
}