import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { RealityCheckSection } from './components/RealityCheckSection';
import { AboutSection } from './components/AboutSection';
import { FiveMMethodSection } from './components/FiveMMethodSection';
import { ProgrammesSection } from './components/ProgrammesSection';
import { FormatsSection } from './components/FormatsSection';
import { TransformationsSection } from './components/TransformationsSection';
import { StarterPlanSection } from './components/StarterPlanSection';
import { AssessmentSection } from './components/AssessmentSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { SoundPill } from './components/SoundPill';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  // Force page to start at absolute top on every reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigateAnchor = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header onNavigateAnchor={handleNavigateAnchor} />

      <main id="top" className="flex-1">
        <HeroSection onNavigateAnchor={handleNavigateAnchor} />
        <MarqueeStrip />
        <RealityCheckSection />
        <AboutSection />
        <FiveMMethodSection />
        <ProgrammesSection onNavigateAnchor={handleNavigateAnchor} />
        <FormatsSection onNavigateAnchor={handleNavigateAnchor} />
        <TransformationsSection />
        <StarterPlanSection />
        <AssessmentSection />
      </main>

      <Footer />
      <MobileStickyBar onNavigateAnchor={handleNavigateAnchor} />
      <SoundPill />
    </div>
  );
}

export default App;
