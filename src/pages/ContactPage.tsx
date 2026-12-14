import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BRAND_INFO } from '../lib/brand';
import { PavaoLogo } from '../components/PavaoLogo';
import { useGsapScrollAnimations } from '../hooks/useGsapAnimations';

type CleaningType = 'Residential Cleaning' | 'Commercial Cleaning';

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  cleaningType: CleaningType;
  location: string;
  preferredDate: string;
  details: string;
  companyWebsite: string; // honeypot field
}

interface BookingErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  cleaningType?: string;
  location?: string;
  preferredDate?: string;
}

interface BookingResponseSuccess {
  ok: true;
  requestId: string;
  emailDispatched: boolean;
  message: string;
}

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapScrollAnimations(pageRef, 'contact');

  const [csrfToken, setCsrfToken] = useState<string>('');
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    cleaningType: 'Residential Cleaning',
    location: '',
    preferredDate: '',
    details: '',
    companyWebsite: '',
  });

  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResponseSuccess | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const fetchCsrfToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { credentials: 'same-origin' });
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        if (data.token) {
          setCsrfToken(data.token);
        }
      }
    } catch {
      // Handled gracefully at submit time if token fetch fails
    }
  };

  useEffect(() => {
    void fetchCsrfToken();
  }, []);

  const validate = (): BookingErrors => {
    const next: BookingErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (
      form.cleaningType !== 'Residential Cleaning' &&
      form.cleaningType !== 'Commercial Cleaning'
    ) {
      next.cleaningType = 'Please choose a cleaning type.';
    }
    if (form.location.trim().length < 3) {
      next.location = 'Please enter your city, address area, or postal code.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select your preferred cleaning date.';
    } else if (form.preferredDate < todayIso) {
      next.preferredDate = 'Preferred date cannot be in the past.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      let activeToken = csrfToken;
      if (!activeToken) {
        const tokenRes = await fetch('/api/csrf-token', { credentials: 'same-origin' });
        if (tokenRes.ok) {
          const tokenData = (await tokenRes.json()) as { token?: string };
          activeToken = tokenData.token ?? '';
          setCsrfToken(activeToken);
        }
      }

      const response = await fetch('/api/booking-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': activeToken,
        },
        credentials: 'same-origin',
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as
        | BookingResponseSuccess
        | { ok: false; error?: string; fieldErrors?: BookingErrors };

      if (!response.ok || !payload.ok) {
        if ('fieldErrors' in payload && payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          ('error' in payload && payload.error) ||
            'Unable to send your booking request right now. Please try again or call (647) 879-9672.'
        );
        return;
      }

      setConfirmation(payload);
      setForm({
        fullName: '',
        phone: '',
        email: '',
        cleaningType: 'Residential Cleaning',
        location: '',
        preferredDate: '',
        details: '',
        companyWebsite: '',
      });
      setErrors({});
      void fetchCsrfToken();
    } catch {
      setSubmitError(
        'Connection error while sending your request. Please try again or call us at (647) 879-9672.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-2xl bg-white px-4 py-3.5 text-base text-[#26352F] placeholder:text-[#26352F]/45 border transition-colors ${
      hasError
        ? 'border-red-600 focus:border-red-600'
        : 'border-[#174B3B]/18 focus:border-[#174B3B]'
    }`;

  return (
    <div ref={pageRef} className="w-full">
      {/* 1. MINT-GREEN EDITORIAL CONTACT HEADER */}
      <section className="bg-gradient-to-b from-[#C9F0E1] via-[#EAF7F0] to-[#FAF9F4] pt-28 pb-14 lg:pt-36 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p
                data-gsap="hero"
                className="font-display text-xs sm:text-sm font-extrabold tracking-wide text-[#28775D] mb-3"
              >
                Contact &amp; Booking Request · Mississauga · Oakville · GTA
              </p>
              <h1
                data-gsap="hero"
                className="font-display font-extrabold text-[#0E3428] leading-[0.95] tracking-[-0.03em] mb-5"
                style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)' }}
              >
                Your cleaner space
                <br />
                <span className="underline decoration-[#C5A96E] decoration-4 underline-offset-8">
                  starts here.
                </span>
              </h1>
              <p data-gsap="hero" className="text-base sm:text-lg text-[#1E2C26]/85 max-w-2xl font-medium">
                Send a residential or commercial cleaning request below, or reach Pavao Cleaning
                Solutions directly by phone or email. We will follow up personally to confirm
                availability and booking details.
              </p>
            </div>

            <div data-gsap="hero" className="flex items-center gap-4 shrink-0">
              <PavaoLogo className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md rounded-full ring-2 ring-[#174B3B]/15" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BOOKING REQUEST FORM & DIRECT CONTACT INFORMATION */}
      <section className="bg-[#FAF9F4] pb-24 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Simple Booking Request Form */}
            <div
              data-gsap="reveal"
              className="lg:col-span-7 rounded-3xl bg-[#EAF7F0] p-6 sm:p-10 lg:p-12"
            >
              <div className="mb-8">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#174B3B] tracking-tight mb-2">
                  Get Your Cleaning Booking Started
                </h2>
                <p className="text-sm sm:text-base text-[#26352F]/80">
                  Submitting this form sends a booking request directly to our team. Preferred dates
                  are subject to confirmation when we contact you.
                </p>
              </div>

              {confirmation ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-3xl bg-white p-8 border border-[#28775D]/25 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className="w-8 h-8 text-[#28775D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-[#174B3B] mb-2">
                        Booking Request Received
                      </h3>
                      <p className="text-base text-[#26352F]/85 leading-relaxed mb-4">
                        {confirmation.message}
                      </p>
                      <p className="text-sm font-semibold text-[#174B3B] mb-6 tabular-nums">
                        Reference: {confirmation.requestId}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setConfirmation(null)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#174B3B] text-white px-6 py-3 font-display text-sm font-extrabold hover:bg-[#28775D] transition-colors"
                        >
                          Submit Another Request
                        </button>
                        <a
                          href={BRAND_INFO.phoneHref}
                          className="inline-flex items-center gap-2 rounded-full bg-[#C9F0E1] text-[#174B3B] px-6 py-3 font-display text-sm font-extrabold hover:bg-[#A9DFD5] transition-colors tabular-nums"
                        >
                          <Phone className="w-4 h-4" aria-hidden="true" />
                          Call {BRAND_INFO.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyWebsite">Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-900"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-sm font-medium">{submitError}</p>
                    </div>
                  )}

                  {/* 1. Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-bold text-[#174B3B] mb-2"
                    >
                      Full Name <span className="text-[#28775D]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-semibold text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  {/* 2. Phone Number & 3. Email Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-bold text-[#174B3B] mb-2"
                      >
                        Phone Number <span className="text-[#28775D]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="(647) 000-0000"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-bold text-[#174B3B] mb-2"
                      >
                        Email Address <span className="text-[#28775D]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* 4. Cleaning Type */}
                  <div>
                    <span className="block text-sm font-bold text-[#174B3B] mb-2">
                      Cleaning Type <span className="text-[#28775D]">*</span>
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(['Residential Cleaning', 'Commercial Cleaning'] as const).map((option) => {
                        const active = form.cleaningType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setForm({ ...form, cleaningType: option })}
                            aria-pressed={active}
                            className={`rounded-2xl px-4 py-3.5 text-left font-display text-base font-bold transition-all border ${
                              active
                                ? 'bg-[#174B3B] text-white border-[#174B3B] shadow-sm'
                                : 'bg-white text-[#174B3B] border-[#174B3B]/18 hover:border-[#174B3B]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {errors.cleaningType && (
                      <p className="mt-1.5 text-xs font-semibold text-red-700">
                        {errors.cleaningType}
                      </p>
                    )}
                  </div>

                  {/* 5. Property Location / Postal Code & 6. Preferred Cleaning Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-bold text-[#174B3B] mb-2"
                      >
                        Property Location / Postal Code <span className="text-[#28775D]">*</span>
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        required
                        placeholder="e.g., Mississauga, L5B"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className={inputClass(Boolean(errors.location))}
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-sm font-bold text-[#174B3B] mb-2"
                      >
                        Preferred Cleaning Date <span className="text-[#28775D]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          required
                          min={todayIso}
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className={`${inputClass(Boolean(errors.preferredDate))} tabular-nums`}
                        />
                        <Calendar
                          className="w-4 h-4 text-[#28775D] pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 hidden sm:block"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 text-xs font-semibold text-red-700">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 7. Additional Details (Optional) */}
                  <div>
                    <label
                      htmlFor="details"
                      className="block text-sm font-bold text-[#174B3B] mb-2"
                    >
                      Additional Details{' '}
                      <span className="font-normal text-[#26352F]/65">(Optional)</span>
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={4}
                      placeholder="Share anything helpful—pets in the home, preferred time of day, or specific rooms/areas to focus on."
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className={inputClass(false)}
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#174B3B] text-white px-8 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#28775D] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {submitting ? 'Sending Request...' : 'Request My Cleaning Booking'}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={BRAND_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#174B3B] px-7 py-4 font-display text-base font-extrabold tracking-tight hover:bg-[#C9F0E1] transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      Call Us: {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Contact & Service Area Column */}
            <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#174B3B] text-white p-8 sm:p-10">
                <p className="text-xs font-bold tracking-wide text-[#C9F0E1] mb-2">
                  Direct Contact
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-6">
                  {BRAND_INFO.name}
                </h2>

                <div className="space-y-6">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="flex items-start gap-4 group"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-[#C9F0E1] text-[#174B3B] flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#C9F0E1]">
                        Call Pavao Today
                      </span>
                      <span className="font-display text-xl font-extrabold text-white tabular-nums group-hover:text-[#C9F0E1] transition-colors">
                        {BRAND_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={BRAND_INFO.emailHref}
                    className="flex items-start gap-4 group"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-white/12 text-[#C9F0E1] flex items-center justify-center shrink-0 group-hover:bg-[#C9F0E1] group-hover:text-[#174B3B] transition-colors">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#C9F0E1]">
                        Direct Email
                      </span>
                      <span className="font-display text-lg font-bold text-white break-all group-hover:text-[#C9F0E1] transition-colors">
                        {BRAND_INFO.email}
                      </span>
                    </div>
                  </a>

                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-white/12 text-[#C9F0E1] flex items-center justify-center shrink-0 group-hover:bg-[#C9F0E1] group-hover:text-[#174B3B] transition-colors">
                      <Instagram className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#C9F0E1]">
                        Instagram
                      </span>
                      <span className="font-display text-lg font-bold text-white group-hover:text-[#C9F0E1] transition-colors">
                        {BRAND_INFO.instagramHandle}
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-3xl bg-[#EFF4EF] p-8">
                <div className="flex items-center gap-2.5 mb-4">
                  <MapPin className="w-5 h-5 text-[#174B3B]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-extrabold text-[#174B3B]">
                    Service Areas
                  </h3>
                </div>
                <p className="text-sm text-[#26352F]/80 leading-relaxed mb-5">
                  Proudly offering residential, commercial, pet-friendly, and detail-oriented
                  cleaning across:
                </p>
                <ul className="space-y-2.5 text-sm font-bold text-[#174B3B]">
                  {BRAND_INFO.serviceAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center justify-between border-b border-[#174B3B]/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span>{area}</span>
                      <span className="text-xs font-medium text-[#28775D]">Available</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
