import React, { useRef } from 'react';
import { ArrowRight, Instagram, MapPin, Phone } from 'lucide-react';
import { BRAND_IMAGES, BRAND_INFO, PageRoute } from '../lib/brand';
import { BrandImage } from '../components/BrandImage';
import { PavaoLogo } from '../components/PavaoLogo';
import { useGsapScrollAnimations } from '../hooks/useGsapAnimations';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapScrollAnimations(pageRef, 'home');

  const go = (route: PageRoute, hash?: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <div ref={pageRef} className="w-full">
      {/* 1. CINEMATIC FULL-BLEED HERO (bright room behind ultra-clear navbar tint) */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end lg:items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={BRAND_IMAGES.heroHome.src}
            alt={BRAND_IMAGES.heroHome.alt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Left-focused directional scrim so top/right daylight interior stays bright & clear */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E3428]/82 via-[#0E3428]/42 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E3428]/72 via-transparent to-transparent lg:hidden"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <p
              data-gsap="hero"
              className="font-display text-xs sm:text-sm font-bold tracking-wide text-[#E7D7B7] mb-4 text-shadow-hero"
            >
              Mississauga · Oakville · Greater Toronto Area
            </p>
            <h1
              data-gsap="hero"
              className="font-display font-extrabold text-white leading-[0.95] tracking-[-0.03em] mb-6 text-shadow-hero"
              style={{ fontSize: 'clamp(2.85rem, 6vw, 5.4rem)' }}
            >
              A cleaner space.
              <br />
              <span className="text-[#C9F0E1] underline decoration-[#C5A96E] decoration-4 underline-offset-8">
                A fresher feeling.
              </span>
            </h1>
            <p
              data-gsap="hero"
              className="text-base sm:text-lg lg:text-xl text-[#FAF9F4] leading-relaxed max-w-2xl mb-10 font-medium text-shadow-hero"
            >
              Professional residential and commercial cleaning across Mississauga, Oakville and the
              GTA. Detail-oriented, pet-friendly cleaning designed to make your space feel fresh
              and welcoming.
            </p>
            <div data-gsap="hero" className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-all shadow-xl whitespace-nowrap shrink-0"
              >
                Book Your Cleaning
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#0E3428]/65 backdrop-blur-md text-white border border-[#C5A96E]/55 px-8 py-4 font-display text-base font-bold tracking-tight hover:bg-[#0E3428] transition-all whitespace-nowrap shrink-0"
              >
                Get a Cleaning Quote
                <ArrowRight className="w-4 h-4 text-[#C9F0E1]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & ABOUT SECTION (Warm Ivory + Deep Forest + Champagne Gold) */}
      <section id="about" className="bg-[#FAF9F4] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                  About Pavao Cleaning Solutions
                </p>
                <h2
                  className="font-display font-extrabold text-[#174B3B] leading-[1.02] tracking-[-0.025em] mb-6"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
                >
                  Details matter.
                  <br />
                  <span className="inline-block bg-[#C9F0E1] text-[#0E3428] px-3 py-0.5 rounded-xl mt-1">
                    Cleanliness defines.
                  </span>
                </h2>
                <p className="text-base sm:text-lg text-[#1E2C26]/85 leading-relaxed mb-5">
                  Pavao Cleaning Solutions serves homeowners and businesses across Mississauga,
                  Oakville, and the Greater Toronto Area with a calm, methodical standard of care.
                  Every visit is shaped around two pillars: thorough attention to detail and genuine
                  respect for the people and pets who live and work inside your space.
                </p>
                <p className="text-base text-[#1E2C26]/80 leading-relaxed">
                  Whether preparing a family residence for a peaceful weekend or maintaining an
                  executive office before clients walk through the door, we bring consistency,
                  discretion, and crisp presentation to every room.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#174B3B]/15">
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    01. Detail-Oriented Care
                  </h3>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Thoughtful focus on fixtures, trim, high-touch surfaces, and clear finishes.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#174B3B] mb-1">
                    02. Pet-Friendly Households
                  </h3>
                  <p className="text-sm text-[#1E2C26]/75 leading-relaxed">
                    Welcoming routines built with your household pets’ comfort and safety in mind.
                  </p>
                </div>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] lg:min-h-[520px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.detailCraft.src}
                  alt={BRAND_IMAGES.detailCraft.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-xs rounded-2xl bg-[#0E3428]/95 backdrop-blur-md p-5 shadow-xl text-white">
                  <div className="flex items-center gap-3.5">
                    <PavaoLogo className="w-12 h-12 shrink-0" />
                    <div>
                      <p className="font-display text-base font-extrabold text-white">
                        Pavao Cleaning Solutions
                      </p>
                      <p className="text-xs font-semibold text-[#C9F0E1]">
                        Mississauga · Oakville · GTA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RESIDENTIAL CLEANING SHOWCASE (Mint & Emerald Bold Contrast) */}
      <section className="bg-[#EAF7F0] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[360px] lg:min-h-[520px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/10">
                <BrandImage
                  src={BRAND_IMAGES.residentialKitchen.src}
                  alt={BRAND_IMAGES.residentialKitchen.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div
              data-gsap="reveal"
              className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center"
            >
              <p className="font-display text-xs font-extrabold tracking-wide text-[#28775D] mb-3">
                01 · Residential Cleaning
              </p>
              <h2
                className="font-display font-extrabold text-[#0E3428] leading-[1.02] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
              >
                Love your home.
                <br />
                <span className="text-[#28775D]">Leave the cleaning to us.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#1E2C26]/85 leading-relaxed mb-8">
                Come home to sunlit countertops, crisp floors, and calm living spaces. Our
                residential cleaning brings reliable care to kitchens, bathrooms, bedrooms, and
                shared family rooms across Mississauga and Oakville.
              </p>

              <div className="space-y-4 mb-9 border-t border-[#174B3B]/15 pt-6">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#174B3B]/12 pb-3">
                  <span className="font-display text-lg font-extrabold text-[#174B3B]">
                    Kitchens &amp; Dining Areas
                  </span>
                  <span className="text-sm font-medium text-[#28775D]">Spotless surfaces &amp; finishes</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#174B3B]/12 pb-3">
                  <span className="font-display text-lg font-extrabold text-[#174B3B]">
                    Bathrooms &amp; Vanity Suites
                  </span>
                  <span className="text-sm font-medium text-[#28775D]">Clear glass &amp; gleaming tile</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-1">
                  <span className="font-display text-lg font-extrabold text-[#174B3B]">
                    Living Rooms &amp; Bedrooms
                  </span>
                  <span className="text-sm font-medium text-[#28775D]">Calm, dust-free comfort</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/residential"
                  onClick={go('/residential')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#174B3B] text-[#C9F0E1] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#0E3428] hover:text-white transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  Get Your Home Fresh Again
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMMERCIAL CLEANING SHOWCASE (Bold Deep Pine Architectural Section) */}
      <section className="bg-[#0E3428] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-5 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                02 · Commercial Cleaning
              </p>
              <h2
                className="font-display font-extrabold text-white leading-[1.02] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)' }}
              >
                A cleaner business.
                <br />
                <span className="text-[#C9F0E1]">A better first impression.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#EFF4EF]/85 leading-relaxed mb-8">
                A well-kept workplace elevates focus for your team and confidence for every visitor.
                Pavao Cleaning Solutions delivers dependable commercial cleaning for offices and
                professional spaces throughout the Greater Toronto Area.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/commercial"
                  onClick={go('/commercial')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-colors whitespace-nowrap shrink-0 shadow-lg"
                >
                  Request Your Commercial Cleaning Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-7">
              <div className="h-full min-h-[360px] lg:min-h-[480px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/15">
                <BrandImage
                  src={BRAND_IMAGES.commercialOffice.src}
                  alt={BRAND_IMAGES.commercialOffice.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PET-FRIENDLY CLEANING PRESENTATION (Luminous Pavao Mint Canvas) */}
      <section className="bg-[#C9F0E1] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div data-gsap="reveal" className="lg:col-span-6">
              <div className="h-full min-h-[360px] lg:min-h-[480px] rounded-3xl overflow-hidden shadow-md ring-1 ring-[#174B3B]/15">
                <BrandImage
                  src={BRAND_IMAGES.petFriendlyLiving.src}
                  alt={BRAND_IMAGES.petFriendlyLiving.alt}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-6 flex flex-col justify-center">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#174B3B] mb-3">
                03 · Pet-Friendly Positioning
              </p>
              <h2
                className="font-display font-extrabold text-[#0E3428] leading-[1.02] tracking-[-0.025em] mb-6"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)' }}
              >
                Fresh homes where every family member{' '}
                <span className="underline decoration-[#174B3B] decoration-4 underline-offset-4">
                  feels at ease.
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#174B3B] leading-relaxed mb-8 font-medium">
                Pets are part of the home. We clean with gentle awareness around dogs and cats,
                paying close attention to floors, rugs, and shared lounging areas so your home feels
                fresh without disrupting their routine.
              </p>
              <div>
                <a
                  href="/contact"
                  onClick={go('/contact')}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0E3428] text-white px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#174B3B] transition-colors whitespace-nowrap shrink-0 shadow-md"
                >
                  Pet-Friendly Cleaning. Detail-Driven Results.
                  <ArrowRight className="w-4 h-4 text-[#C9F0E1]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SERVICE AREAS & VISUAL SHOWCASE */}
      <section className="bg-[#FAF9F4] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                GTA Coverage &amp; Visual Showcase
              </p>
              <h2
                className="font-display font-extrabold text-[#174B3B] leading-[1.05] tracking-[-0.025em] mb-5"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
              >
                Serving Mississauga, Oakville &amp; the Greater Toronto Area.
              </h2>
              <p className="text-base text-[#1E2C26]/80 leading-relaxed mb-6">
                Follow our ongoing cleaning work and updates on Instagram{' '}
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#174B3B] underline decoration-[#C5A96E] decoration-2 underline-offset-4 hover:text-[#28775D]"
                >
                  {BRAND_INFO.instagramHandle}
                </a>
                . Showcase interiors on this website illustrate the calm, finished atmosphere we
                strive to bring to every home and workspace.
              </p>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-display text-sm font-extrabold text-[#174B3B] hover:text-[#28775D] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Visit {BRAND_INFO.instagramHandle} on Instagram</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {BRAND_INFO.serviceAreas.map((area, idx) => (
                <div
                  key={area}
                  className="rounded-3xl bg-[#174B3B] text-white p-7 flex flex-col justify-between min-h-[190px] shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#C9F0E1] tabular-nums">
                      0{idx + 1}
                    </span>
                    <MapPin className="w-5 h-5 text-[#C5A96E]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-white leading-snug">
                      {area}
                    </h3>
                    <p className="text-xs font-medium text-[#C9F0E1]/85 mt-1.5">
                      Residential &amp; Commercial
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CONVERSION BAND */}
      <section className="bg-[#EAF7F0] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-gsap="reveal"
            className="rounded-3xl bg-[#0E3428] text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10 shadow-xl"
          >
            <div className="max-w-2xl">
              <p className="font-display text-xs font-extrabold tracking-wide text-[#C5A96E] mb-3">
                Ready When You Are
              </p>
              <h2
                className="font-display font-extrabold text-white leading-[1.02] tracking-[-0.025em] mb-4"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                Let&apos;s make your space{' '}
                <span className="text-[#C9F0E1]">shine.</span>
              </h2>
              <p className="text-base sm:text-lg text-[#EFF4EF]/85 leading-relaxed">
                Tell us about your home or commercial property in Mississauga, Oakville, or the GTA,
                and we will reach out promptly to confirm details and scheduling.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
              <a
                href="/contact"
                onClick={go('/contact')}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C9F0E1] text-[#0E3428] px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-white transition-colors whitespace-nowrap shadow-md"
              >
                Your Cleaner Space Starts Here
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/10 text-white border border-[#C5A96E]/45 px-8 py-4 font-display text-base font-bold tracking-tight hover:bg-white/20 transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C9F0E1]" aria-hidden="true" />
                Call Pavao Today: {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
