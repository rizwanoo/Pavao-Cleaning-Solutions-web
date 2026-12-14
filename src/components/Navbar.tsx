import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_INFO, PageRoute } from '../lib/brand';
import { PavaoLogo } from './PavaoLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'residential' | 'commercial' | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [currentRoute]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenDropdown = (menu: 'residential' | 'commercial') => {
    clearCloseTimer();
    setOpenDropdown(menu);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  // Contact page sits on a light mint/ivory top; other pages sit directly over full-bleed hero photography.
  const isLightHeader = scrolled || currentRoute === '/contact' || mobileOpen;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(route, hash);
  };

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 py-2 font-display text-[15px] font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
      isLightHeader
        ? active
          ? 'text-[#174B3B]'
          : 'text-[#1E2C26] hover:text-[#28775D]'
        : active
        ? 'text-[#C9F0E1] text-shadow-nav'
        : 'text-white hover:text-[#C9F0E1] text-shadow-nav'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isLightHeader
          ? 'bg-[#FAF9F4]/95 backdrop-blur-md border-b border-[#174B3B]/12 shadow-sm'
          : 'bg-[#0E3428]/14 backdrop-blur-[5px] border-b border-white/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 md:h-24">
          {/* Zone 1: Prominent Pavao Emblem + Stylish Two-Tone Single-Line Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center gap-3 sm:gap-4 shrink-0 group focus-visible:rounded-xl"
            aria-label="Pavao Cleaning Solutions Home"
          >
            <PavaoLogo className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[74px] lg:h-[74px] transition-transform duration-300 group-hover:scale-[1.04] drop-shadow-md rounded-full ring-2 ring-white/40" />
            <span
              className={`font-display text-lg sm:text-xl lg:text-[26px] font-extrabold tracking-[-0.025em] whitespace-nowrap shrink-0 transition-colors ${
                isLightHeader ? 'text-[#174B3B]' : 'text-white text-shadow-nav'
              }`}
            >
              Pavao{' '}
              <span className={isLightHeader ? 'text-[#28775D]' : 'text-[#C9F0E1]'}>
                Cleaning Solutions
              </span>
            </span>
          </a>

          {/* Zone 2: Upgraded Bold Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={navLinkClass(currentRoute === '/')}
            >
              Home
              {currentRoute === '/' && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                    isLightHeader ? 'bg-[#C5A96E]' : 'bg-[#C9F0E1]'
                  }`}
                />
              )}
            </a>

            {/* Residential with stable hover bridge dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleOpenDropdown('residential')}
              onMouseLeave={handleScheduleClose}
            >
              <a
                href="/residential"
                onClick={(e) => handleLinkClick(e, '/residential')}
                onFocus={() => handleOpenDropdown('residential')}
                aria-expanded={openDropdown === 'residential'}
                className={navLinkClass(currentRoute === '/residential')}
              >
                Residential
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'residential' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {currentRoute === '/residential' && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                      isLightHeader ? 'bg-[#C5A96E]' : 'bg-[#C9F0E1]'
                    }`}
                  />
                )}
              </a>

              {openDropdown === 'residential' && (
                <div
                  onMouseEnter={clearCloseTimer}
                  onMouseLeave={handleScheduleClose}
                  className="absolute left-0 top-full pt-2.5 w-64 z-50"
                >
                  <div className="rounded-2xl bg-[#FAF9F4] border border-[#174B3B]/12 shadow-xl p-2 text-[#1E2C26]">
                    <a
                      href="/residential"
                      onClick={(e) => handleLinkClick(e, '/residential')}
                      className="block rounded-xl px-4 py-2.5 font-display text-sm font-extrabold text-[#174B3B] hover:bg-[#C9F0E1]/60 transition-colors whitespace-nowrap"
                    >
                      Residential Overview
                    </a>
                    <a
                      href="/residential#living-spaces"
                      onClick={(e) => handleLinkClick(e, '/residential', 'living-spaces')}
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#EAF7F0] hover:text-[#174B3B] transition-colors whitespace-nowrap"
                    >
                      Kitchens &amp; Bathrooms
                    </a>
                    <a
                      href="/residential#pet-friendly"
                      onClick={(e) => handleLinkClick(e, '/residential', 'pet-friendly')}
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#EAF7F0] hover:text-[#174B3B] transition-colors whitespace-nowrap"
                    >
                      Pet-Friendly Home Care
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Commercial with stable hover bridge dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleOpenDropdown('commercial')}
              onMouseLeave={handleScheduleClose}
            >
              <a
                href="/commercial"
                onClick={(e) => handleLinkClick(e, '/commercial')}
                onFocus={() => handleOpenDropdown('commercial')}
                aria-expanded={openDropdown === 'commercial'}
                className={navLinkClass(currentRoute === '/commercial')}
              >
                Commercial
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === 'commercial' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                {currentRoute === '/commercial' && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                      isLightHeader ? 'bg-[#C5A96E]' : 'bg-[#C9F0E1]'
                    }`}
                  />
                )}
              </a>

              {openDropdown === 'commercial' && (
                <div
                  onMouseEnter={clearCloseTimer}
                  onMouseLeave={handleScheduleClose}
                  className="absolute left-0 top-full pt-2.5 w-64 z-50"
                >
                  <div className="rounded-2xl bg-[#FAF9F4] border border-[#174B3B]/12 shadow-xl p-2 text-[#1E2C26]">
                    <a
                      href="/commercial"
                      onClick={(e) => handleLinkClick(e, '/commercial')}
                      className="block rounded-xl px-4 py-2.5 font-display text-sm font-extrabold text-[#174B3B] hover:bg-[#C9F0E1]/60 transition-colors whitespace-nowrap"
                    >
                      Commercial Overview
                    </a>
                    <a
                      href="/commercial#offices"
                      onClick={(e) => handleLinkClick(e, '/commercial', 'offices')}
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#EAF7F0] hover:text-[#174B3B] transition-colors whitespace-nowrap"
                    >
                      Office Environments
                    </a>
                    <a
                      href="/commercial#workspaces"
                      onClick={(e) => handleLinkClick(e, '/commercial', 'workspaces')}
                      className="block rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#EAF7F0] hover:text-[#174B3B] transition-colors whitespace-nowrap"
                    >
                      Detail-Oriented Spaces
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="/#about"
              onClick={(e) => handleLinkClick(e, '/', 'about')}
              className={navLinkClass(false)}
            >
              About
            </a>

            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={navLinkClass(currentRoute === '/contact')}
            >
              Contact
              {currentRoute === '/contact' && (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${
                    isLightHeader ? 'bg-[#C5A96E]' : 'bg-[#C9F0E1]'
                  }`}
                />
              )}
            </a>
          </nav>

          {/* Zone 3: Bold Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-[15px] font-extrabold tracking-tight transition-all duration-200 whitespace-nowrap shrink-0 ${
                isLightHeader
                  ? 'bg-[#174B3B] text-[#C9F0E1] hover:bg-[#0E3428] hover:text-white shadow-sm'
                  : 'bg-[#C9F0E1] text-[#174B3B] hover:bg-white shadow-lg ring-1 ring-white/40'
              }`}
            >
              Book a Cleaning
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                isLightHeader
                  ? 'text-[#174B3B] hover:bg-[#EAF7F0]'
                  : 'text-white bg-[#174B3B]/35 backdrop-blur-sm hover:bg-[#174B3B]/60'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F4] border-t border-[#174B3B]/10 shadow-lg px-4 py-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`rounded-xl px-4 py-3 font-display text-base font-extrabold ${
                currentRoute === '/' ? 'bg-[#C9F0E1] text-[#174B3B]' : 'text-[#1E2C26] hover:bg-[#EAF7F0]'
              }`}
            >
              Home
            </a>
            <a
              href="/residential"
              onClick={(e) => handleLinkClick(e, '/residential')}
              className={`rounded-xl px-4 py-3 font-display text-base font-extrabold ${
                currentRoute === '/residential'
                  ? 'bg-[#C9F0E1] text-[#174B3B]'
                  : 'text-[#1E2C26] hover:bg-[#EAF7F0]'
              }`}
            >
              Residential Cleaning
            </a>
            <a
              href="/commercial"
              onClick={(e) => handleLinkClick(e, '/commercial')}
              className={`rounded-xl px-4 py-3 font-display text-base font-extrabold ${
                currentRoute === '/commercial'
                  ? 'bg-[#C9F0E1] text-[#174B3B]'
                  : 'text-[#1E2C26] hover:bg-[#EAF7F0]'
              }`}
            >
              Commercial Cleaning
            </a>
            <a
              href="/#about"
              onClick={(e) => handleLinkClick(e, '/', 'about')}
              className="rounded-xl px-4 py-3 font-display text-base font-extrabold text-[#1E2C26] hover:bg-[#EAF7F0]"
            >
              About Pavao
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={`rounded-xl px-4 py-3 font-display text-base font-extrabold ${
                currentRoute === '/contact'
                  ? 'bg-[#C9F0E1] text-[#174B3B]'
                  : 'text-[#1E2C26] hover:bg-[#EAF7F0]'
              }`}
            >
              Contact &amp; Booking
            </a>
            <div className="pt-3 mt-2 border-t border-[#174B3B]/10 flex flex-col gap-3">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#174B3B] text-[#C9F0E1] px-5 py-3.5 font-display text-base font-extrabold"
              >
                Book a Cleaning
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center justify-center rounded-full bg-[#EAF7F0] text-[#174B3B] px-5 py-3 font-display text-sm font-bold tabular-nums"
              >
                Call {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
