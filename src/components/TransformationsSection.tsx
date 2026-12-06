import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const TransformationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = siteConfig.transformations.cases.length;

  // Editorial ScrollTrigger reveal for headings and desktop cards (two-way)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-proof-head]', {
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

      gsap.from('[data-proof-card]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-proof-grid]',
          start: 'top 86%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Mobile IntersectionObserver for live 01 / 03 slide counter during horizontal swipe
  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idxAttr = bestEntry.target.getAttribute('data-slide-index');
          if (idxAttr) {
            setActiveSlide(Number(idxAttr));
          }
        }
      },
      {
        root,
        threshold: [0.55, 0.75, 0.9],
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const formattedCurrent = String(activeSlide).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <section ref={sectionRef} id="client-proof" className="bg-surface border-t border-outline">
      <div className="max-w-7xl mx-auto md:px-12 lg:px-page-margin py-section-mobile md:py-section flex flex-col gap-6 md:gap-12">
        <div className="px-page-margin-mobile md:px-0 flex flex-col gap-2 md:gap-3 max-w-2xl">
          <span
            data-proof-head
            className="font-label text-label-md font-bold text-primary uppercase tracking-[0.15em]"
          >
            {siteConfig.transformations.label}
          </span>
          <h2
            data-proof-head
            className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase"
          >
            {siteConfig.transformations.title}
          </h2>
          <p
            data-proof-head
            className="font-body text-on-surface-variant text-pretty text-[14px] leading-[1.6]"
          >
            {siteConfig.transformations.subtitle}
          </p>
        </div>

        {/* Mobile (< 768px): Touch-Swipeable 82vw Snap Carousel */}
        <div
          ref={carouselRef}
          className="md:hidden flex overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain gap-4 px-page-margin-mobile no-scrollbar"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {siteConfig.transformations.cases.map((item, idx) => (
            <article
              key={item.caseNumber}
              data-carousel-slide
              data-slide-index={idx + 1}
              className="bg-surface-container border border-outline rounded-sm flex flex-col shrink-0 snap-start min-w-[82vw] max-w-[82vw]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface border-b border-outline">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top block brightness-[0.94] contrast-[1.04]"
                />
                <span className="absolute bottom-0 left-0 bg-primary text-surface font-label font-bold uppercase px-3 py-1.5 text-[11px] tracking-[0.1em]">
                  {item.badge}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-between gap-4 p-5">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between font-label text-primary uppercase text-[11px] tracking-[0.14em]">
                    <span>{item.caseNumber}</span>
                    <span className="font-display text-[16px] leading-none" aria-hidden="true">
                      “
                    </span>
                  </div>
                  <p className="font-body text-on-surface text-pretty text-[13.5px] leading-[1.6]">
                    {item.quote}
                  </p>
                </div>
                <p className="border-t border-outline pt-3.5 font-label text-on-surface-variant uppercase text-[11px] tracking-[0.06em]">
                  {item.attribution}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Live Swipe Counter (IntersectionObserver driven) */}
        <div className="md:hidden px-page-margin-mobile">
          <p className="font-label text-on-surface-variant uppercase text-[11px] tracking-[0.1em]">
            ← SWIPE FOR MORE CLIENT CASES //{' '}
            <span className="text-primary tabular-nums">
              {formattedCurrent} / {formattedTotal}
            </span>{' '}
            →
          </p>
        </div>

        {/* Desktop (>= 768px): 3-Column Editorial Proof Dossier Grid */}
        <div data-proof-grid className="hidden md:grid md:grid-cols-3 gap-6 items-stretch">
          {siteConfig.transformations.cases.map((item) => (
            <div key={item.caseNumber} data-proof-card className="h-full">
              <article className="h-full bg-surface-container border border-outline rounded-sm flex flex-col transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface border-b border-outline">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top block brightness-[0.94] contrast-[1.04]"
                  />
                  <span className="absolute bottom-0 left-0 bg-primary text-surface font-label font-bold uppercase px-3 py-1.5 text-[11px] tracking-[0.1em]">
                    {item.badge}
                  </span>
                </div>
                <div className="flex-1 flex flex-col justify-between gap-5 p-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between font-label text-primary uppercase text-[11px] tracking-[0.14em]">
                      <span>{item.caseNumber}</span>
                      <span className="font-display text-[16px] leading-none" aria-hidden="true">
                        “
                      </span>
                    </div>
                    <p className="font-body text-on-surface text-pretty text-[14px] leading-[1.65]">
                      {item.quote}
                    </p>
                  </div>
                  <p className="border-t border-outline pt-4 font-label text-on-surface-variant uppercase text-[12px] tracking-[0.06em]">
                    {item.attribution}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
