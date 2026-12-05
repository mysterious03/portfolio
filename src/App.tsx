import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { StickyCardStack } from './components/StickyCardStack';
import { DynamicIslandNav } from './components/DynamicIslandNav';

const SkillsBentoSection = lazy(() =>
  import('./components/SkillsBentoSection').then((m) => ({ default: m.SkillsBentoSection })),
);
const ResearchSection = lazy(() =>
  import('./components/ResearchSection').then((m) => ({ default: m.ResearchSection })),
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection })),
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer })),
);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="gb-shell-grid min-h-screen overflow-x-clip bg-[#EAE6DA] text-[#1E2028]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#1E2028] focus:px-4 focus:py-2 focus:font-pixel focus:text-xs focus:font-bold focus:text-[#A3E635]"
        >
          Skip to content
        </a>
        <main id="main-content">
          <Hero />
          <AboutSection />
          <StickyCardStack />
          <Suspense fallback={null}>
            <SkillsBentoSection />
            <ResearchSection />
            <ExperienceSection />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <DynamicIslandNav />
      </div>
    </MotionConfig>
  );
}

export default App;
