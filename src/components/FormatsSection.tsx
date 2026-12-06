import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { ArrowForwardIcon, CheckIcon } from './Icons';
import { MagneticAnchor } from './MagneticAnchor';

gsap.registerPlugin(ScrollTrigger);

interface FormatsSectionProps {
  onNavigateAnchor: (href: string) => void;
}

export const FormatsSection: React.FC<FormatsSectionProps> = ({ onNavigateAnchor }) => {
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
      gsap.from('[data-formats-head]', {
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

      gsap.from('[data-format-card]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-formats-cards]',
          start: 'top 86%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });

      gsap.from('[data-focus-track]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-focus-tracks]',
          start: 'top 88%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="formats" className="border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col gap-2 md:gap-3">
          <span data-formats-head className="font-label text-label-md text-primary uppercase">
            {siteConfig.formats.label}
          </span>
          <h2
            data-formats-head
            className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase"
          >
            {siteConfig.formats.title}
          </h2>
        </div>

        {/* Top Row: 2 Format Cards */}
        <div data-formats-cards className="flex flex-col md:grid md:grid-cols-2 gap-5 md:gap-8 items-stretch">
          {siteConfig.formats.cards.map((card) => (
            <div key={card.id} data-format-card className="h-full">
              <article className="h-full bg-surface-container border border-outline rounded p-6 md:p-8 flex flex-col justify-between gap-4 md:gap-6 transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl">
                <div className="flex flex-col gap-4">
                  <span className="font-label text-label-md text-primary uppercase">
                    {card.regionLabel}
                  </span>
                  <h3 className="font-headline text-headline-md md:text-title-lg text-on-surface uppercase">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
                    <span className="md:hidden">{card.descriptionMobile}</span>
                    <span className="hidden md:inline">{card.descriptionDesktop}</span>
                  </p>

                  {/* Mobile bullets */}
                  <ul className="md:hidden border-t border-outline pt-4 flex flex-col gap-2.5">
                    {card.bulletsMobile.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="font-body text-body-sm text-on-surface">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Desktop bullets */}
                  <ul className="hidden md:flex border-t border-outline pt-5 flex-col gap-3">
                    {card.bulletsDesktop.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="font-body text-body-sm text-on-surface">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-outline pt-4 md:pt-5 mt-5 md:mt-0">
                  <MagneticAnchor
                    href="#assessment-form"
                    onClick={handleAssessmentScroll}
                    className="group inline-flex items-center gap-1.5 md:gap-2 font-label font-bold text-[13px] md:text-label-lg text-primary hover:text-on-surface transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl"
                  >
                    <span className="md:hidden">{card.ctaLabel}</span>
                    <span
                      className="md:hidden inline-block transition-transform duration-150 ease-out group-hover:translate-x-[4px]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                    <span className="hidden md:inline">{card.ctaLabel}</span>
                    <ArrowForwardIcon className="hidden md:inline-block w-3.5 h-3.5 transition-transform duration-150 ease-out group-hover:translate-x-[4px]" />
                  </MagneticAnchor>
                </div>
              </article>
            </div>
          ))}
        </div>

        {/* Bottom Row: 3 Editorial Focus Tracks */}
        <div
          data-focus-tracks
          className="border-t border-outline pt-8 md:pt-10 flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {siteConfig.formats.focusTracks.map((track, idx) => (
            <article
              key={track.eyebrow}
              data-focus-track
              className={`flex flex-col gap-1.5 md:gap-3 ${
                idx > 0 ? 'border-t border-outline pt-5 md:border-t-0 md:pt-0' : ''
              }`}
            >
              <span className="font-label text-label-md text-primary uppercase">
                {track.eyebrow}
              </span>
              <h3 className="font-headline text-title-lg text-on-surface uppercase">
                {track.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                <span className="md:hidden">{track.descriptionMobile}</span>
                <span className="hidden md:inline">{track.descriptionDesktop}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
