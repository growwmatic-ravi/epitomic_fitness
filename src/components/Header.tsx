import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { getDirectWhatsAppUrl } from '../lib/leadService';
import { CloseIcon, MenuIcon } from './Icons';
import { MagneticAnchor } from './MagneticAnchor';

interface HeaderProps {
  onNavigateAnchor: (href: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateAnchor }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateAnchor(href);
  };

  const assessmentWhatsappUrl = getDirectWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin py-4 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, '#top')}
          className="font-display text-title-md md:text-title-lg text-on-surface uppercase tracking-tight"
        >
          <span>{siteConfig.brand.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <MagneticAnchor
          wrapperClassName="hidden md:inline-block"
          href={assessmentWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label font-medium px-5 py-2.5 rounded-sm transition-all duration-300 ease-out md:hover:scale-[1.02] md:hover:shadow-xl hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="text-label-lg">{siteConfig.headerCtaLabel}</span>
        </MagneticAnchor>

        <button
          id="mobile-menu-btn"
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container text-on-surface border border-outline rounded-sm transition-colors duration-state-change hover:border-primary"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Collapsible Mobile Nav Drawer */}
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={`${
          mobileMenuOpen ? 'flex' : 'hidden'
        } md:hidden border-t border-outline bg-surface-container px-page-margin-mobile py-4 flex-col gap-3`}
      >
        {siteConfig.navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleAnchorClick(e, link.href)}
            className="font-label text-label-lg text-on-surface py-1"
          >
            {link.label}
          </a>
        ))}
        <a
          href={assessmentWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileMenuOpen(false)}
          className="font-label text-label-lg text-primary py-1"
        >
          {siteConfig.headerCtaLabel}
        </a>
      </nav>
    </header>
  );
};
