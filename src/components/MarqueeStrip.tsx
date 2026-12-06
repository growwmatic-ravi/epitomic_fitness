import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { siteConfig } from '../data/siteConfig';

const MARQUEE_REPEATS = [0, 1, 2];

export const MarqueeStrip: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackARef = useRef<HTMLDivElement | null>(null);
  const trackBRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !trackARef.current || !trackBRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to([trackARef.current, trackBRef.current], {
        xPercent: -100,
        repeat: -1,
        ease: 'none',
        duration: 15,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-surface-container border-t border-outline py-[18px]"
      aria-label="Brand statement ticker"
    >
      <div className="flex w-max items-center text-on-surface uppercase font-marquee font-normal text-[20px] md:text-[22px] leading-[1.2] tracking-[0.06em]">
        <div ref={trackARef} className="flex items-center shrink-0 will-change-transform">
          {MARQUEE_REPEATS.map((idx) => (
            <React.Fragment key={`a-${idx}`}>
              <span className="whitespace-nowrap">{siteConfig.marquee.phrase}</span>
              <span className="text-primary mx-5 md:mx-6" aria-hidden="true">
                {siteConfig.marquee.divider}
              </span>
            </React.Fragment>
          ))}
        </div>
        <div
          ref={trackBRef}
          className="flex items-center shrink-0 will-change-transform"
          aria-hidden="true"
        >
          {MARQUEE_REPEATS.map((idx) => (
            <React.Fragment key={`b-${idx}`}>
              <span className="whitespace-nowrap">{siteConfig.marquee.phrase}</span>
              <span className="text-primary mx-5 md:mx-6">{siteConfig.marquee.divider}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
