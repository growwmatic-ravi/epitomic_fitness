import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const RealityCheckSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-reality-reveal]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.14,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-12 items-start">
          <div className="md:col-span-4">
            <span data-reality-reveal className="font-label text-label-md text-primary uppercase inline-block">
              {siteConfig.realityCheck.label}
            </span>
          </div>
          <div className="md:col-span-8 flex flex-col gap-4 md:gap-6">
            <h2
              data-reality-reveal
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase text-balance"
            >
              {siteConfig.realityCheck.headline}
            </h2>
            <p
              data-reality-reveal
              className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty"
            >
              <span className="md:hidden">{siteConfig.realityCheck.bodyMobile}</span>
              <span className="hidden md:inline">{siteConfig.realityCheck.bodyDesktop}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
