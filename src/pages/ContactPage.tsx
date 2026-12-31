import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactValidationResult,
} from '../utils/portfolioLogic';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // hidden honeypot
  const [errors, setErrors] = useState<ContactValidationResult['errors']>({});
  const [copied, setCopied] = useState(false);
  const [planeLaunching, setPlaneLaunching] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const el = document.createElement('textarea');
      el.value = PROFILE.email;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        el.remove();
      }
    }
  };

  const clearFieldError = (field: 'name' | 'email' | 'message') => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, message, companyWebsite });
    if (res.isSpam) {
      return;
    }
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }

    setErrors({});
    setMailtoHref(buildMailtoHref(PROFILE.email, { name, email, message }));
    setPlaneLaunching(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(
      () => {
        setSubmitted(true);
      },
      reduced ? 0 : 420
    );
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setCompanyWebsite('');
    setErrors({});
    setPlaneLaunching(false);
    setSubmitted(false);
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-80px)] items-center overflow-x-clip bg-[#f6f5f1] pt-28 pb-20 lg:pt-32"
      style={{
        backgroundImage:
          'radial-gradient(circle at 16% 24%, rgba(30,47,71,0.055), transparent 46%), radial-gradient(circle at 84% 72%, rgba(124,45,54,0.035), transparent 44%)',
      }}
    >
      <div className="mx-auto grid w-full max-w-[1120px] gap-12 px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        {/* Left column */}
        <div data-scroll-speed="-0.02" className="reveal-item lg:col-span-6">
          <p className="font-mono text-[12px] font-medium tracking-[0.05em] text-[#1e2f47] uppercase">
            Contact
          </p>

          <h1 className="mt-3 text-[clamp(2.8rem,5.8vw,4.8rem)] leading-[0.96] font-semibold tracking-[-0.04em] text-[#111318]">
            A conversation worth <span className="font-editorial font-normal">starting.</span>
          </h1>

          <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-[#525866]">
            Open to conversations on finance, real estate, entrepreneurship, mentorship, and
            internship opportunities. Reach out directly or send a note here.
          </p>

          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-6 inline-block border-b border-[#111318]/40 pb-1 text-[clamp(1.25rem,2.4vw,1.65rem)] font-medium tracking-[-0.02em] text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
          >
            {PROFILE.email}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] transition-colors hover:border-[#111318]/35"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] transition-colors hover:border-[#111318]/35"
            >
              Instagram
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Clean 2x2 metadata strip */}
          <dl className="mt-10 grid max-w-md grid-cols-2 gap-x-8 gap-y-5 border-t border-[#111318]/10 pt-6">
            <div>
              <dt className="font-mono text-[11px] text-[#525866] uppercase">Based in</dt>
              <dd className="mt-1 text-[14.5px] font-medium text-[#111318]">{PROFILE.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[#525866] uppercase">Phone</dt>
              <dd className="mt-1 font-mono text-[14px] font-medium text-[#111318] tabular-nums">
                {PROFILE.phone}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[#525866] uppercase">Availability</dt>
              <dd className="mt-1 text-[14.5px] font-medium text-[#1e2f47]">
                {PROFILE.availabilityShort}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[#525866] uppercase">Focus</dt>
              <dd className="mt-1 text-[14.5px] font-medium text-[#111318]">{PROFILE.focus}</dd>
            </div>
          </dl>
        </div>

        {/* Right column — Translucent form + animated paper plane behind top-right */}
        <div className="relative pt-10 lg:col-span-6 lg:pt-0">
          {/* Decorative SVG paper plane behind top-right corner (z-0, pointer-events-none) */}
          <svg
            viewBox="0 0 560 460"
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-12 z-0 w-[440px] max-w-none select-none sm:-top-20 sm:-right-20 sm:w-[540px]"
          >
            {/* Dashed cubic Bézier flight path sweeping visibly along right margin */}
            <path
              d="M 160 420 C 330 370, 445 250, 456 122"
              fill="none"
              stroke="rgba(17,19,24,0.22)"
              strokeWidth="1.6"
              strokeDasharray="6 6"
              className="dash-animated"
            />
            {/* Folded paper plane polygon */}
            <g className={planeLaunching ? 'plane-launch' : 'plane-float'}>
              <g transform="translate(410, 56)">
                <polygon
                  points="0,46 98,0 54,68"
                  fill="rgba(255,255,255,0.92)"
                  stroke="rgba(17,19,24,0.68)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <polygon
                  points="30,57 98,0 44,82"
                  fill="rgba(30,47,71,0.22)"
                  stroke="rgba(17,19,24,0.68)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <polygon
                  points="30,57 54,68 44,82"
                  fill="rgba(17,19,24,0.08)"
                  stroke="rgba(17,19,24,0.68)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </svg>

          {/* Translucent frosted white form card (lighter blur for silky Chromebook performance) */}
          <div data-scroll-scale="true" className="relative z-10 rounded-[30px] border border-[#111318]/12 bg-white/88 p-7 shadow-[0_24px_60px_rgba(17,19,24,0.075)] backdrop-blur-[6px] sm:p-9">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1e2f47]/12 text-[#1e2f47]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.02em] text-[#111318]">
                  Message ready to send.
                </h2>
                <p className="mx-auto mt-2.5 max-w-sm text-[14.5px] leading-relaxed text-[#525866]">
                  Thank you, {name.trim()}. Because this portfolio stays private with no external
                  form backend, open the pre-filled email below in your mail app to send directly.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] hover:bg-[#1e2f47]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Open in email app
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-[#111318]">
                    Send a message
                  </h2>
                  <p className="mt-1 text-[14px] text-[#525866]">
                    Share an opportunity, project inquiry, or introduction.
                  </p>
                </div>

                {/* Hidden honeypot against spam bots */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {/* Side-by-side Name and Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#111318]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError('name');
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-white/95 px-4 py-2.5 text-[14px] text-[#111318] placeholder:text-[#525866]/60 transition-colors focus:border-[#1e2f47] focus:outline-none ${
                        errors.name ? 'border-[#7c2d36]' : 'border-[#111318]/14'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-[12px] text-[#7c2d36]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#111318]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-white/95 px-4 py-2.5 text-[14px] text-[#111318] placeholder:text-[#525866]/60 transition-colors focus:border-[#1e2f47] focus:outline-none ${
                        errors.email ? 'border-[#7c2d36]' : 'border-[#111318]/14'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-[12px] text-[#7c2d36]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#111318]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError('message');
                    }}
                    placeholder="How can we connect?"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`mt-1.5 w-full resize-none rounded-xl border bg-white/95 px-4 py-3 text-[14px] text-[#111318] placeholder:text-[#525866]/60 transition-colors focus:border-[#1e2f47] focus:outline-none ${
                      errors.message ? 'border-[#7c2d36]' : 'border-[#111318]/14'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-[12px] text-[#7c2d36]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111318] px-7 py-2.5 text-[14px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  <span>Send message</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
