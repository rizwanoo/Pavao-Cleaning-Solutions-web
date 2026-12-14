import React from 'react';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../lib/brand';
import { PavaoLogo } from './PavaoLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="bg-[#0E3428] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/15">
          <div className="lg:col-span-5 flex flex-col items-start gap-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-4 group"
              aria-label="Pavao Cleaning Solutions Home"
            >
              <PavaoLogo className="w-24 h-24 shrink-0 transition-transform duration-300 group-hover:scale-[1.04] rounded-full ring-2 ring-[#C5A96E]/45" />
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Pavao <span className="text-[#C9F0E1]">Cleaning Solutions</span>
                </p>
                <p className="text-sm font-semibold text-[#E7D7B7] mt-1">
                  Mississauga · Oakville · Greater Toronto Area
                </p>
              </div>
            </a>
            <p className="text-base leading-relaxed text-[#EFF4EF]/85 max-w-md">
              Detail-oriented, pet-friendly residential and commercial cleaning designed to make
              homes and workplaces across the GTA feel fresh and welcoming.
            </p>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9F0E1] text-[#0E3428] px-7 py-3.5 font-display text-sm font-extrabold tracking-tight hover:bg-white transition-colors shadow-md"
            >
              Book Your Cleaning Today
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-extrabold text-[#E7D7B7] mb-4">Navigation</h2>
            <ul className="space-y-3 text-sm font-semibold text-[#EFF4EF]/90">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#C9F0E1] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/residential"
                  onClick={(e) => handleLinkClick(e, '/residential')}
                  className="hover:text-[#C9F0E1] transition-colors"
                >
                  Residential Cleaning
                </a>
              </li>
              <li>
                <a
                  href="/commercial"
                  onClick={(e) => handleLinkClick(e, '/commercial')}
                  className="hover:text-[#C9F0E1] transition-colors"
                >
                  Commercial Cleaning
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleLinkClick(e, '/', 'about')}
                  className="hover:text-[#C9F0E1] transition-colors"
                >
                  About Pavao
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#C9F0E1] transition-colors"
                >
                  Contact &amp; Booking Request
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#E7D7B7] mb-4">
                Direct Contact
              </h2>
              <ul className="space-y-3 text-sm text-[#EFF4EF]/90">
                <li>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 font-bold hover:text-[#C9F0E1] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C9F0E1] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_INFO.emailHref}
                    className="inline-flex items-center gap-2.5 font-semibold hover:text-[#C9F0E1] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#C9F0E1] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-semibold hover:text-[#C9F0E1] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C9F0E1] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-extrabold text-[#E7D7B7] mb-2">
                Service Areas
              </h3>
              <p className="inline-flex items-start gap-2.5 text-sm text-[#EFF4EF]/85">
                <MapPin className="w-4 h-4 text-[#C9F0E1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mississauga · Oakville · Greater Toronto Area (GTA), Ontario</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFF4EF]/70">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>Residential &amp; Commercial Cleaning · Pet-Friendly · Detail-Oriented</p>
        </div>
      </div>
    </footer>
  );
};
