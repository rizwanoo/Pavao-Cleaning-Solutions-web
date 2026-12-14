import React, { useRef } from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO, PageRoute } from '../lib/brand';
import { BrandImage } from '../components/BrandImage';
import { useGsapScrollAnimations } from '../hooks/useGsapAnimations';

interface CommercialPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const CommercialPage: React.FC<CommercialPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapScrollAnimations(pageRef, 'commercial');

  const go = (route: PageRoute, hash?: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div ref={pageRef} className="w-full">
      {/* 1. COMMERCIAL HERO */}
      <section className="relative min-h-[78vh] lg:min-h-[85vh] flex items-end lg:items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_IMAGES.commercialOffice.src}
            alt={BRAND_IMAGES.commercialOffice.alt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E3428]/84 via-[#0E3428]/44 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <p
              data-gsap="hero"
              className="font-display text-xs sm:text-sm font-bold tracking-wide text-[#E7D7B7] mb-4 text-shadow-hero"
            >
              Commercial Cleaning · Mississauga · Oakville · Greater Toronto Area
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-extrabold text-white leading-[0.95] tracking-[-0.03em] mb-6 text-shadow-hero"
              style={{ fontSize: 'clamp(2.7rem, 5.4vw, 4.9rem)' }}
            >
              A cleaner business.
              <br />
              <span className="text-[#C9F0E1] underline decoration-[#C5A96E] decoration-4 underline-offset-8">
                A better first impression.
              </span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-lg lg:text-xl text-[#FAF9F4] leading-relaxed max-w-2xl mb-9 font-medium text-shadow-hero"
            >
              Consistent, detail-oriented commercial cleaning for workplaces across Mississauga,
              Oakville, and the GTA—helping your team and clients step into an immaculate
              environment every day.
            </p>
            <div data-gsap="hero" className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-colors shadow-xl whitespace-nowrap shrink-0"
              >
                Get Your Commercial Cleaning Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OFFICE ENVIRONMENTS & WORKSPACES */}
      <section id="offices" className="bg-[#FAF9F4] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                01 · Office Environments
              </p>
              <h2
                className="font-display font-extrabold text-[#174B3B] leading-[1.03] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.3rem)' }}
              >
                Prepared reception areas,{' '}
                <span className="inline-block bg-[#C9F0E1] text-[#0E3428] px-3 py-0.5 rounded-xl">
                  boardrooms &amp; desks.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#1E2C26]/85 leading-relaxed mb-8">
                Every commercial space reflects the standards of the people inside it. From clean
                glass partitions and polished entryway floors to organized break areas and desks, we
                approach business premises with thorough, unobtrusive care.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#174B3B]/15">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    Reception &amp; Client Areas
                  </h3>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Clear glass, dust-free seating, and crisp floors that welcome every guest.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    Workspaces &amp; Meeting Rooms
                  </h3>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Methodical surface care and tidy shared zones ready for the workday ahead.
                  </p>
                </div>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[460px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.heroHome.src}
                  alt="Bright sunlit commercial-grade architectural interior with polished surfaces and calm minimalist order"
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WORKSPACES & DETAIL-ORIENTED CARE */}
      <section id="workspaces" className="bg-[#EAF7F0] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.detailCraft.src}
                  alt={BRAND_IMAGES.detailCraft.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#28775D] mb-3">
                02 · Detail-Oriented Business Care
              </p>
              <h2
                className="font-display font-extrabold text-[#0E3428] leading-[1.03] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)' }}
              >
                Dependable presentation across Mississauga, Oakville &amp; the GTA.
              </h2>
              <p className="text-base sm:text-lg text-[#1E2C26]/85 leading-relaxed mb-8">
                Whether your office needs regular upkeep or a thorough refresh, we work directly
                with business owners and managers to tailor cleaning details around your space and
                schedule.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={go('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#174B3B] text-[#C9F0E1] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#0E3428] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  Request Your Commercial Cleaning Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL ENQUIRY CTA */}
      <section className="bg-[#C9F0E1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-gsap="reveal"
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#174B3B] mb-2">
                Commercial Enquiries
              </p>
              <h2
                className="font-display font-extrabold text-[#0E3428] leading-[1.03] tracking-[-0.025em] mb-3"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.1rem)' }}
              >
                Ready to discuss your commercial space?
              </h2>
              <p className="text-base sm:text-lg text-[#174B3B] font-medium">
                Submit a commercial cleaning request online, email us directly, or call{' '}
                <span className="font-extrabold tabular-nums">{BRAND_INFO.phoneDisplay}</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0E3428] text-white px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#174B3B] transition-colors whitespace-nowrap shadow-md"
              >
                Get Your Commercial Cleaning Quote
                <ArrowRight className="w-4 h-4 text-[#C9F0E1]" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.emailHref}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#174B3B] px-6 py-4 font-display text-base font-extrabold hover:bg-[#FAF9F4] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email Pavao
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#174B3B] px-6 py-4 font-display text-base font-extrabold hover:bg-[#FAF9F4] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
