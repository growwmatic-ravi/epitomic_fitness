import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { ArrowForwardIcon } from './Icons';

interface MobileStickyBarProps {
  onNavigateAnchor: (href: string) => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onNavigateAnchor }) => {
  const handleAssessmentScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateAnchor('#assessment-form');
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface-container border-t border-outline px-page-margin-mobile py-3 flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <span className="font-label text-label-md text-on-surface uppercase">
          {siteConfig.mobileStickyBar.title}
        </span>
        <span className="font-body text-body-sm text-on-surface-variant">
          {siteConfig.mobileStickyBar.subtitle}
        </span>
      </div>
      <a
        href="#assessment-form"
        onClick={handleAssessmentScroll}
        className="inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary font-label font-medium px-4 py-3 rounded-sm transition-colors duration-state-change hover:bg-on-surface"
      >
        <span className="text-label-lg">{siteConfig.mobileStickyBar.ctaLabel}</span>
        <ArrowForwardIcon className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};
