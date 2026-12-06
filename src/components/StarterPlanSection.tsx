import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { getDirectWhatsAppUrl } from '../lib/leadService';
import { WhatsAppIcon } from './Icons';
import { MagneticAnchor } from './MagneticAnchor';

export const StarterPlanSection: React.FC = () => {
  const starterPlanUrl = getDirectWhatsAppUrl();

  return (
    <section
      id="starter-plan"
      className="bg-surface-container border-t border-outline"
      style={{ padding: 'clamp(48px, 7vw, 80px) clamp(20px, 6vw, 96px)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        {/* Left Side: Editorial Hook & Blueprint Strip */}
        <div className="flex flex-col items-start">
          <span className="font-label text-primary uppercase block font-bold text-[11px] tracking-[0.15em] mb-3">
            {siteConfig.starterPlan.label}
          </span>
          <h2 className="font-display text-on-surface uppercase text-[clamp(1.7rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.02em] mb-[14px]">
            {siteConfig.starterPlan.title}
          </h2>
          <p className="font-body text-on-surface-variant text-pretty text-[14px] md:text-[15px] leading-[1.6] max-w-[580px]">
            {siteConfig.starterPlan.description}
          </p>
          <p className="font-label text-on-surface uppercase text-[12px] leading-[1.6] tracking-[0.06em] mt-[18px]">
            {siteConfig.starterPlan.pillars.map((pillar, idx) => (
              <React.Fragment key={pillar}>
                {idx > 0 && (
                  <span className="text-primary mx-1 md:mx-1.5" aria-hidden="true">
                    /
                  </span>
                )}
                <span>{pillar}</span>
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* Right Side / Bottom: One-Tap WhatsApp CTA */}
        <div className="w-full md:w-auto flex flex-col items-center shrink-0">
          <MagneticAnchor
            wrapperClassName="w-full md:w-auto inline-block"
            href={starterPlanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary text-center font-label font-bold text-[13px] md:text-[14px] tracking-[0.06em] uppercase px-5 py-[18px] md:px-7 transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            style={{ borderRadius: '2px' }}
          >
            <WhatsAppIcon className="w-4 h-4 md:w-[17px] md:h-[17px] shrink-0" />
            <span className="md:hidden">
              Get your plan now{' '}
              <span
                className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-[4px]"
                aria-hidden="true"
              >
                →
              </span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1">
              <span>Get your plan now</span>
              <span
                className="inline-block transition-transform duration-150 ease-out group-hover:translate-x-[4px]"
                aria-hidden="true"
              >
                →
              </span>
            </span>
          </MagneticAnchor>
        </div>
      </div>
    </section>
  );
};
