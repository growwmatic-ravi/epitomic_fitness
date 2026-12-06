import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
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

      gsap.from('[data-about-cert]', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '[data-about-certs-grid]',
          start: 'top 88%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-section-mobile md:py-section">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left Vertical Portrait (5 cols on desktop) */}
          <div data-about-reveal className="w-full md:col-span-5">
            <figure className="rounded-md overflow-hidden border border-outline bg-surface-container">
              <img
                src={siteConfig.about.image}
                alt={siteConfig.about.imageAlt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover object-top block"
              />
            </figure>
          </div>

          {/* Right Grounded 15-Year Story (7 cols on desktop) */}
          <div className="w-full md:col-span-7 flex flex-col gap-4 md:gap-6">
            <span
              data-about-reveal
              className="font-label text-label-md text-primary uppercase"
            >
              {siteConfig.about.label}
            </span>

            <h2
              data-about-reveal
              className="font-display text-display-md-mobile md:text-display-md text-on-surface uppercase"
            >
              {siteConfig.about.name}
            </h2>

            <p
              data-about-reveal
              className="font-body text-on-surface max-w-prose text-pretty text-[15px] md:text-[16px] leading-[1.7]"
            >
              {siteConfig.about.bioLead}{' '}
              <span className="text-on-surface-variant">{siteConfig.about.bioDetail}</span>
            </p>

            {/* Core Expertise Strip */}
            <div data-about-reveal className="border-t border-outline pt-5 md:pt-6 my-2">
              <span className="font-label text-primary uppercase block text-[11px] tracking-[0.15em] mb-2">
                {siteConfig.about.expertiseLabel}
              </span>
              <p className="font-body text-on-surface text-[14px] leading-[1.6]">
                {siteConfig.about.expertiseItems.map((item, idx) => (
                  <React.Fragment key={item}>
                    {idx > 0 && (
                      <span className="text-primary mx-1.5" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </React.Fragment>
                ))}
              </p>
            </div>

            {/* 4 Architectural Certification Credentials (2x2 Grid) */}
            <div
              data-about-certs-grid
              className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-3 border-t border-outline pt-5 md:pt-6"
            >
              {siteConfig.about.certifications.map((cert) => (
                <div
                  key={cert.acronym}
                  data-about-cert
                  className="bg-surface-container border border-outline rounded-sm flex flex-col px-[18px] py-[16px]"
                >
                  <span className="font-display text-primary uppercase block text-[15px] leading-[1.2] mb-1.5">
                    {cert.acronym}
                  </span>
                  <span className="font-body text-on-surface block text-[13px] leading-[1.45]">
                    {cert.fullName}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
