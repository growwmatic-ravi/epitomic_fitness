import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { ArrowDownwardIcon, ArrowForwardIcon } from './Icons';
import { MagneticAnchor } from './MagneticAnchor';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigateAnchor: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateAnchor }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const stripeRef = useRef<HTMLDivElement | null>(null);
  const headlineLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Layer 3 (z-30): Energetic continuous vertical breathing float on suyesh-cutout.webp
      const floatTargets = heroEl.querySelectorAll('[data-hero-float]');
      if (floatTargets.length > 0) {
        gsap.to(floatTargets, {
          y: -15,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Scroll-driven 2.5D depth parallax for background stripe and headline layers
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.75,
        },
      });

      if (stripeRef.current) {
        scrollTl.to(
          stripeRef.current,
          {
            yPercent: 14,
            xPercent: -6,
            ease: 'none',
          },
          0
        );
      }

      if (headlineLayerRef.current) {
        scrollTl.to(
          headlineLayerRef.current,
          {
            y: -24,
            ease: 'none',
          },
          0
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleAssessmentScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateAnchor('#assessment-form');
  };

  return (
    <section
      ref={heroRef}
      className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin pt-6 md:pt-8 pb-section-mobile md:pb-0 flex flex-col gap-6 md:gap-10"
    >
      {/* Top Architectural Meta-Strip */}
      <div className="border-y border-outline py-2.5 md:py-3 flex flex-wrap items-center justify-between gap-2 md:gap-4 font-label text-label-sm uppercase tracking-[0.12em] md:tracking-[0.15em]">
        <span className="text-on-surface-variant md:hidden">{siteConfig.hero.metaMobile[0]}</span>
        <span className="text-on-surface-variant hidden md:inline">{siteConfig.hero.metaDesktop[0]}</span>

        <span className="text-primary">{siteConfig.hero.metaDesktop[1]}</span>

        <span className="text-on-surface-variant md:hidden">{siteConfig.hero.metaMobile[2]}</span>
        <span className="text-on-surface-variant hidden md:inline">{siteConfig.hero.metaDesktop[2]}</span>
      </div>

      {/* Depth Layer 2 (z-20): Full-Bleed Monumental Headline Block */}
      <div ref={headlineLayerRef} className="relative z-20 flex flex-col gap-2">
        <h1 className="font-display text-on-surface uppercase flex flex-col gap-1 md:gap-0 text-[clamp(2.1rem,9.5vw,2.75rem)] md:text-[clamp(2.6rem,6.5vw,6.2rem)] leading-[0.95] tracking-[-0.02em]">
          <span className="block text-left">{siteConfig.hero.headlineLine1}</span>
          <span className="block text-right">
            {siteConfig.hero.headlineLine2Prefix}
            <span className="text-primary">{siteConfig.hero.headlineLine2Punctuation}</span>
          </span>
        </h1>
      </div>

      {/* Mobile Portrait Frame (< 768px): 4:5 Editorial 2.5D Frame */}
      {/* Keep figure free of clip-path/z-index so z-10 backdrop stays behind z-20 headline and z-30 cutout stays in front */}
      <figure className="relative md:hidden">
        {/* Depth Layer 1 (z-10): Dark Backdrop + 45-deg Burnt Clay Diagonal Stripe */}
        <div
          className="relative z-10 w-full aspect-[4/5] overflow-hidden border border-outline bg-surface-container"
          style={{ background: 'linear-gradient(135deg, #141413 0%, #1E1D1B 58%, #141413 100%)' }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '165%',
              height: '96px',
              backgroundColor: '#C86D44',
              transform: 'translate(-50%, -50%) rotate(-45deg)',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 42%, transparent 35%, rgba(20, 20, 19, 0.55) 100%)',
            }}
          />
        </div>

        {/* Depth Layer 3 (z-30): Foreground Cutout In Front of Headline & Anchored Flush at Bottom */}
        <div
          className="pointer-events-none select-none z-30"
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            height: '120%',
            width: 'auto',
            clipPath: 'inset(-120% -25% 0px -25%)',
          }}
        >
          <img
            data-hero-float
            src={siteConfig.hero.cutoutImage}
            alt={siteConfig.hero.cutoutAlt}
            className="relative block h-full w-auto max-w-none object-contain object-bottom will-change-transform"
            style={{ top: '16px' }}
          />
        </div>

        <figcaption className="absolute bottom-0 right-0 z-40 bg-primary text-on-primary px-3.5 py-2">
          <span className="font-label text-label-md uppercase">{siteConfig.hero.figcaption}</span>
        </figcaption>
      </figure>

      {/* Mobile Intro Copy, CTAs & Credentials (< 768px) */}
      <div className="md:hidden border-t border-outline pt-6 flex flex-col gap-5">
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          {siteConfig.hero.subtitle}
        </p>

        <div className="flex flex-col items-start gap-4">
          <a
            href="#assessment-form"
            onClick={handleAssessmentScroll}
            className="w-full inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary font-label font-medium px-6 py-4 transition-colors duration-state-change hover:bg-on-surface"
            style={{ borderRadius: '2px' }}
          >
            <span className="text-label-lg uppercase">{siteConfig.hero.primaryCtaLabel}</span>
            <ArrowForwardIcon className="w-4 h-4" />
          </a>

          <a
            href="#five-m-method"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAnchor('#five-m-method');
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface underline underline-offset-4 decoration-outline hover:text-primary"
          >
            <span>{siteConfig.hero.secondaryCtaLabel}</span>
            <ArrowDownwardIcon className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="border-t border-outline pt-4">
          <p className="font-label text-label-md text-on-surface-variant uppercase">
            {siteConfig.hero.credentials}
          </p>
        </div>
      </div>

      {/* Desktop Asymmetric Editorial Lower Grid (12 Columns, >= 768px) */}
      {/* Avoid z-index on grid/figure so z-10 backdrop, z-20 headline, and z-30 cutout share the section stacking context */}
      <div className="hidden md:grid border-t border-outline grid-cols-12 gap-0 items-stretch">
        {/* Columns 1–5: Left Architectural Info Column */}
        <div className="col-span-5 border-r border-outline pr-8 lg:pr-10 pt-8 pb-10 lg:pb-12 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-7">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {siteConfig.hero.subtitle}
            </p>

            <div className="flex flex-col items-start gap-4">
              <MagneticAnchor
                href="#assessment-form"
                onClick={handleAssessmentScroll}
                className="group inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary font-label font-medium px-6 py-3.5 transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                style={{ borderRadius: '2px' }}
              >
                <span className="text-label-lg uppercase">{siteConfig.hero.primaryCtaLabel}</span>
                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-[4px]" />
              </MagneticAnchor>

              <a
                href="#five-m-method"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateAnchor('#five-m-method');
                }}
                className="group inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface underline underline-offset-4 decoration-outline hover:text-primary hover:decoration-primary transition-colors duration-state-change"
              >
                <span>{siteConfig.hero.secondaryCtaLabel}</span>
                <ArrowDownwardIcon className="w-3.5 h-3.5 transition-transform duration-150 ease-out group-hover:translate-y-[4px]" />
              </a>
            </div>
          </div>

          <div className="border-t border-outline pt-5">
            <p className="font-label text-label-md text-on-surface-variant uppercase">
              {siteConfig.hero.credentials}
            </p>
          </div>
        </div>

        {/* Columns 6–12: Right Editorial 2.5D Portrait Frame Anchored Flush to Bottom */}
        <div className="col-span-7 pl-8 lg:pl-10 pt-0 pb-0 flex flex-col justify-end">
          <figure className="relative -mt-4 w-full">
            {/* Depth Layer 1 (z-10): Dark Backdrop + 45° Burnt Clay Diagonal Stripe */}
            <div
              className="relative z-10 w-full aspect-[14/10] overflow-hidden border border-b-0 border-outline bg-surface-container"
              style={{
                background: 'linear-gradient(135deg, #141413 0%, #1E1D1B 58%, #141413 100%)',
              }}
            >
              <div
                ref={stripeRef}
                aria-hidden="true"
                className="will-change-transform"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: '150%',
                  height: '118px',
                  backgroundColor: '#C86D44',
                  transform: 'translate(-50%, -50%) rotate(-45deg)',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 42%, transparent 35%, rgba(20, 20, 19, 0.55) 100%)',
                }}
              />
            </div>

            {/* Depth Layer 3 (z-30): Larger Foreground Cutout In Front of "LASTS." & Anchored Flush to Marquee Top */}
            <div
              className="pointer-events-none select-none z-30"
              style={{
                position: 'absolute',
                bottom: 0,
                left: '52%',
                transform: 'translateX(-50%)',
                height: '128%',
                width: 'auto',
                clipPath: 'inset(-120% -25% 0px -25%)',
              }}
            >
              <img
                data-hero-float
                src={siteConfig.hero.cutoutImage}
                alt={siteConfig.hero.cutoutAlt}
                className="relative block h-full w-auto max-w-none object-contain object-bottom will-change-transform"
                style={{ top: '16px' }}
              />
            </div>

            <figcaption className="absolute bottom-0 right-0 z-40 bg-primary text-on-primary px-4 py-2">
              <span className="font-label text-label-md uppercase">{siteConfig.hero.figcaption}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
