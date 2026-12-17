import {AnimatePresence, LayoutGroup, MotionConfig} from 'motion/react';
import {useCallback, useEffect, useState} from 'react';
import {LoadingScreen} from './components/LoadingScreen';
import {NavItem} from './config/site.config';
import {InterestCategoryId, interestsData} from './data/interests.data';
import {MainLayout} from './layouts/MainLayout';
import {AboutSection} from './sections/AboutSection';
import {ContactSection} from './sections/ContactSection';
import {HeroSection} from './sections/HeroSection';
import {InterestDetailPage} from './sections/InterestDetailPage';
import {InterestSection} from './sections/InterestSection';
import {scrollToSection} from './utils/scroll';

const validInterestIds = new Set<InterestCategoryId>(
  interestsData.map((item) => item.id),
);

function parseInterestFromHash(): InterestCategoryId | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#interest\/([a-z-]+)$/);
  if (match && validInterestIds.has(match[1] as InterestCategoryId)) {
    return match[1] as InterestCategoryId;
  }
  return null;
}

export default function App() {
  const [selectedInterestId, setSelectedInterestId] =
    useState<InterestCategoryId | null>(() => parseInterestFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setSelectedInterestId(parseInterestFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenInterest = useCallback((id: InterestCategoryId) => {
    setSelectedInterestId(id);
    if (window.location.hash !== `#interest/${id}`) {
      window.history.pushState(null, '', `#interest/${id}`);
    }
  }, []);

  const handleBackToInterests = useCallback(() => {
    setSelectedInterestId(null);
    if (window.location.hash.startsWith('#interest/')) {
      window.history.pushState(null, '', '#interests');
    }
  }, []);

  const handleNavigateSection = useCallback(
    (id: NavItem['id']) => {
      if (selectedInterestId !== null) {
        setSelectedInterestId(null);
        window.history.pushState(null, '', `#${id}`);
        window.requestAnimationFrame(() => {
          scrollToSection(id);
        });
      } else {
        scrollToSection(id);
      }
    },
    [selectedInterestId],
  );

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <LoadingScreen />
        <MainLayout
          activeNavOverride={selectedInterestId ? 'interests' : undefined}
          onNavigateSection={handleNavigateSection}
        >
          <HeroSection />
          <AboutSection />
          <InterestSection
            selectedInterestId={selectedInterestId}
            onSelectInterest={handleOpenInterest}
          />
          <ContactSection />
        </MainLayout>

        <AnimatePresence>
          {selectedInterestId && (
            <InterestDetailPage
              key="interest-detail-overlay"
              interestId={selectedInterestId}
              onBack={handleBackToInterests}
              onSelectInterest={handleOpenInterest}
            />
          )}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}
