import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const FiveMMethodSection: React.FC = () => {
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-fivem-head]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });

      gsap.from('[data-fivem-row]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-fivem-list]',
          start: 'top 86%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="five-m-method" className="bg-surface-container border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-2 md:gap-3">
          <span data-fivem-head className="font-label text-label-md text-primary uppercase">
            {siteConfig.fiveMMethod.label}
          </span>
          <h2
            data-fivem-head
            className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase"
          >
            {siteConfig.fiveMMethod.title}
          </h2>
          <p data-fivem-head className="font-body text-body-md md:text-body-lg text-on-surface-variant">
            {siteConfig.fiveMMethod.subtitle}
          </p>
        </div>

        <div data-fivem-list className="border-t border-outline flex flex-col" role="list">
          {siteConfig.fiveMMethod.pillars.map((pillar) => {
            const isActive = activePillar === pillar.number;
            return (
              <button
                key={pillar.number}
                data-fivem-row
                type="button"
                role="listitem"
                aria-pressed={isActive}
                onClick={() =>
                  setActivePillar((prev) => (prev === pillar.number ? null : pillar.number))
                }
                className={`text-left w-full bg-transparent border-b px-0 py-6 md:py-8 flex flex-col md:grid md:grid-cols-12 md:items-center gap-2 md:gap-6 transition-colors duration-state-change hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive ? 'border-primary' : 'border-outline'
                }`}
              >
                {/* Mobile header row */}
                <div className="flex items-baseline gap-4 md:contents">
                  <span className="md:col-span-2 font-display text-display-md-mobile md:text-display-md text-primary tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="md:col-span-3 font-headline text-headline-md text-on-surface uppercase">
                    {pillar.title}
                  </h3>
                </div>
                <p className="md:col-span-7 font-body text-[16px] leading-[1.6] md:text-body-md text-on-surface-variant text-pretty">
                  {pillar.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
