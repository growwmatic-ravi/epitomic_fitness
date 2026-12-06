import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { getDirectWhatsAppUrl } from '../lib/leadService';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export const Footer: React.FC = () => {
  const generalWhatsappUrl = getDirectWhatsAppUrl();

  return (
    <footer className="border-t border-outline">
      <div className="max-w-7xl mx-auto px-page-margin-mobile md:px-12 lg:px-page-margin pt-6 pb-24 md:py-8 flex items-center justify-between gap-4 md:gap-6">
        <p className="font-body text-body-sm text-on-surface-variant">
          <span className="md:hidden">{siteConfig.brand.copyrightMobile}</span>
          <span className="hidden md:inline">{siteConfig.brand.copyrightDesktop}</span>
        </p>

        <div className="flex items-center gap-6 shrink-0">
          <span className="hidden md:inline font-label text-label-md text-on-surface-variant uppercase">
            {siteConfig.brand.tagline}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="glass-social-btn"
            >
              <InstagramIcon className="w-[17px] h-[17px] md:w-[18px] md:h-[18px]" />
            </a>
            <a
              href={generalWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="glass-social-btn"
            >
              <WhatsAppIcon className="w-[17px] h-[17px] md:w-[18px] md:h-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
