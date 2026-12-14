import React, { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO, PageRoute } from '../lib/brand';
import { BrandImage } from '../components/BrandImage';
import { useGsapScrollAnimations } from '../hooks/useGsapAnimations';

interface ResidentialPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const ResidentialPage: React.FC<ResidentialPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapScrollAnimations(pageRef, 'residential');

  const go = (route: PageRoute, hash?: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div ref={pageRef} className="w-full">
      {/* 1. RESIDENTIAL HERO */}
      <section className="relative min-h-[78vh] lg:min-h-[85vh] flex items-end lg:items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_IMAGES.residentialKitchen.src}
            alt={BRAND_IMAGES.residentialKitchen.alt}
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
              Residential Cleaning · Mississauga · Oakville · GTA
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-extrabold text-white leading-[0.95] tracking-[-0.03em] mb-6 text-shadow-hero"
              style={{ fontSize: 'clamp(2.7rem, 5.4vw, 4.9rem)' }}
            >
              Love your home.
              <br />
              <span className="text-[#C9F0E1] underline decoration-[#C5A96E] decoration-4 underline-offset-8">
                Leave the cleaning to us.
              </span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-lg lg:text-xl text-[#FAF9F4] leading-relaxed max-w-2xl mb-9 font-medium text-shadow-hero"
            >
              Thoughtful, detail-oriented residential cleaning crafted for modern households—and
              gentle around the pets who call your home theirs.
            </p>
            <div data-gsap="hero" className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-colors shadow-xl whitespace-nowrap shrink-0"
              >
                Book Your Home Cleaning
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIVING SPACES, KITCHENS & BATHROOMS */}
      <section id="living-spaces" className="bg-[#FAF9F4] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div data-gsap="reveal" className="max-w-3xl">
            <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
              Room-by-Room Care
            </p>
            <h2
              className="font-display font-extrabold text-[#174B3B] leading-[1.03] tracking-[-0.025em] mb-5"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.3rem)' }}
            >
              Every corner attended to with{' '}
              <span className="inline-block bg-[#C9F0E1] text-[#0E3428] px-3 py-0.5 rounded-xl">
                quiet precision.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#1E2C26]/85 leading-relaxed">
              Every home has its own rhythm. We tailor residential cleaning requests to your living
              spaces, focusing on high-touch surfaces, clear finishes, and a welcoming, organized
              feeling throughout the house.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[460px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.residentialBath.src}
                  alt={BRAND_IMAGES.residentialBath.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#28775D] mb-3">
                01 · Kitchens &amp; Bathrooms
              </p>
              <h3
                className="font-display font-extrabold text-[#174B3B] leading-[1.05] tracking-[-0.025em] mb-5"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)' }}
              >
                Bright, refreshed spaces that feel genuinely restful.
              </h3>
              <p className="text-base text-[#1E2C26]/85 leading-relaxed mb-6">
                From marble islands and stovetops to frameless shower glass, mirrors, and vanity
                fixtures, we take care with delicate stone, tile, and hardware so surfaces gleam
                naturally without harsh residue.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#174B3B]/15">
                <div>
                  <h4 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    Kitchens &amp; Counters
                  </h4>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Careful attention to stone surfaces, sinks, cabinet fronts, and floors.
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    Bathrooms &amp; Glass
                  </h4>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Crisp mirrors, spotless fixtures, and fresh, tidy presentation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div
              data-gsap="reveal"
              className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-center"
            >
              <p className="font-display text-xs font-extrabold tracking-wide text-[#28775D] mb-3">
                02 · Detail-Oriented Cleaning
              </p>
              <h3
                className="font-display font-extrabold text-[#174B3B] leading-[1.05] tracking-[-0.025em] mb-5"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)' }}
              >
                The small details make the whole room feel new.
              </h3>
              <p className="text-base text-[#1E2C26]/85 leading-relaxed mb-8">
                Baseboards, light switches, door handles, window sills, and living area floors—our
                detail-oriented approach ensures nothing feels overlooked when you walk back into
                your home.
              </p>
              <div>
                <a
                  href="/contact"
                  onClick={go('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#174B3B] text-[#C9F0E1] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#0E3428] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  Make Your Home Feel Fresh Again
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6 order-1 lg:order-2">
              <div className="h-full min-h-[340px] lg:min-h-[460px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.detailCraft.src}
                  alt={BRAND_IMAGES.detailCraft.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PET-FRIENDLY RESIDENTIAL CARE (Deep Forest Bold Finale) */}
      <section id="pet-friendly" className="bg-[#0E3428] text-white py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="h-full min-h-[360px] lg:min-h-[480px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/15">
                <BrandImage
                  src={BRAND_IMAGES.petFriendlyLiving.src}
                  alt={BRAND_IMAGES.petFriendlyLiving.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                03 · Pet-Friendly Home Care
              </p>
              <h2
                className="font-display font-extrabold text-white leading-[1.03] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.25rem)' }}
              >
                Clean living spaces,{' '}
                <span className="text-[#C9F0E1]">welcoming for pets too.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#EFF4EF]/85 leading-relaxed mb-8">
                Whether you have a curious dog or a quiet indoor cat, we keep your home calm,
                tidy, and fresh while respecting your pets’ comfort and everyday spaces across
                Mississauga, Oakville, and the GTA.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  onClick={go('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-lg"
                >
                  Book Your Home Cleaning
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white border border-[#C5A96E]/45 px-7 py-4 font-display text-base font-bold hover:bg-white/20 transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C9F0E1]" aria-hidden="true" />
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
