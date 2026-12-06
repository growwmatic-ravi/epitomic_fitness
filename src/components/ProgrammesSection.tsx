import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { MagneticAnchor } from './MagneticAnchor';

gsap.registerPlugin(ScrollTrigger);

function renderCtaWithAnimatedArrow(label: string) {
  const hasArrow = label.endsWith('→');
  const text = hasArrow ? label.slice(0, -1).trimEnd() : label;

  return (
    <>
      <span>{text}</span>
      {hasArrow && (
        <span
          className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-[4px]"
          aria-hidden="true"
        >
          →
        </span>
      )}
    </>
  );
}

interface ProgrammesSectionProps {
  onNavigateAnchor: (href: string) => void;
}

export const ProgrammesSection: React.FC<ProgrammesSectionProps> = ({ onNavigateAnchor }) => {
  const [activeTabId, setActiveTabId] = useState<string>(siteConfig.programmes.tracks[0].id);
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleAssessmentScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateAnchor('#assessment-form');
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-prog-head]', {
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

      gsap.from('[data-prog-card]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-prog-matrix]',
          start: 'top 86%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeTrack =
    siteConfig.programmes.tracks.find((t) => t.id === activeTabId) ??
    siteConfig.programmes.tracks[0];

  return (
    <section ref={sectionRef} id="programmes" className="bg-surface border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section flex flex-col gap-6 md:gap-12">
        <div className="flex flex-col gap-2 md:gap-3 max-w-2xl">
          <span
            data-prog-head
            className="font-label text-label-md font-bold text-primary uppercase tracking-[0.15em]"
          >
            {siteConfig.programmes.label}
          </span>
          <h2
            data-prog-head
            className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase"
          >
            {siteConfig.programmes.title}
          </h2>
          <p
            data-prog-head
            className="font-body text-on-surface-variant text-pretty text-[14px] leading-[1.6]"
          >
            {siteConfig.programmes.subtitle}
          </p>
        </div>

        {/* Mobile (< 768px): Interactive 4-Track Tab Switcher with smooth fade transition */}
        <div className="md:hidden">
          <div className="grid grid-cols-4 border border-outline" role="tablist" aria-label="Coaching Programmes">
            {siteConfig.programmes.tracks.map((track, idx) => {
              const isSelected = activeTabId === track.id;
              return (
                <button
                  key={track.id}
                  id={`tab-${track.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${track.id}`}
                  onClick={() => setActiveTabId(track.id)}
                  className={`py-3 px-1.5 font-label uppercase text-center transition-colors duration-state-change text-[11px] tracking-[0.06em] ${
                    idx < siteConfig.programmes.tracks.length - 1 ? 'border-r border-outline' : ''
                  } ${
                    isSelected
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {track.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="bg-surface-container border border-t-0 border-outline p-6">
            <div
              key={activeTrack.id}
              id={`panel-${activeTrack.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTrack.id}`}
              className="flex flex-col gap-4 animate-panel-fade"
            >
              <span className="font-label text-primary uppercase text-[11px] tracking-[0.14em]">
                {activeTrack.eyebrow}
              </span>
              <h3 className="font-display text-on-surface uppercase text-[19px] leading-[1.2] tracking-[-0.02em]">
                {activeTrack.title}
              </h3>
              <p className="font-body text-on-surface-variant text-pretty text-[14px] leading-[1.6]">
                {activeTrack.description}
              </p>
              <ul className="border-t border-outline pt-4 flex flex-col gap-2.5 font-body text-on-surface text-[13.5px] leading-[1.5]">
                {activeTrack.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="text-primary shrink-0" aria-hidden="true">
                      +
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#assessment-form"
                onClick={handleAssessmentScroll}
                className="group w-full inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary font-label font-bold uppercase py-3.5 px-4 mt-2 transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl hover:bg-on-surface text-[13px] tracking-[0.06em]"
              >
                {renderCtaWithAnimatedArrow(activeTrack.ctaLabel)}
              </a>
            </div>
          </div>
        </div>

        {/* Desktop (>= 768px): 4-Column Architectural Hairline Matrix */}
        <div
          data-prog-matrix
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-y border-outline"
        >
          {siteConfig.programmes.tracks.map((track, idx) => (
            <div
              key={track.id}
              data-prog-card
              className={`h-full ${
                idx < siteConfig.programmes.tracks.length - 1 ? 'lg:border-r lg:border-outline' : ''
              } ${idx % 2 === 0 ? 'md:border-r md:border-outline' : ''} ${
                idx < 2 ? 'md:border-b md:border-outline lg:border-b-0' : ''
              }`}
            >
              <article className="h-full flex flex-col justify-between gap-8 px-6 py-8 hover:bg-surface-container transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl">
                <div className="flex flex-col gap-4">
                  <span className="font-label text-primary uppercase text-[11px] tracking-[0.14em]">
                    {track.eyebrow}
                  </span>
                  <h3 className="font-display text-on-surface uppercase text-[19px] leading-[1.2] tracking-[-0.02em]">
                    {track.title}
                  </h3>
                  <p className="font-body text-on-surface-variant text-pretty text-[14px] leading-[1.6]">
                    {track.description}
                  </p>
                  <ul className="border-t border-outline pt-4 flex flex-col gap-2.5 font-body text-on-surface text-[13.5px] leading-[1.5]">
                    {track.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-primary shrink-0" aria-hidden="true">
                          +
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-outline pt-5">
                  <MagneticAnchor
                    href="#assessment-form"
                    onClick={handleAssessmentScroll}
                    className="group inline-flex items-center gap-1.5 font-label font-bold text-primary hover:text-on-surface transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl text-[13.5px]"
                  >
                    {renderCtaWithAnimatedArrow(track.ctaLabel)}
                  </MagneticAnchor>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
