import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MarketParticleCanvas } from '../components/MarketParticleCanvas';
import { ResumeModal } from '../components/ResumeModal';
import { KEY_METRICS, PROFILE, PROJECTS, SITE_DIRECTORY } from '../data/portfolioData';
import { clampParallaxOffset } from '../utils/portfolioLogic';
import type { RoutePath } from '../utils/router';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const heroTrackRef = useRef<HTMLElement | null>(null);
  const heroTypeRef = useRef<HTMLDivElement | null>(null);
  const heroResolveRef = useRef<HTMLDivElement | null>(null);
  const heroHudRef = useRef<HTMLSpanElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let rafId = 0;
    const applyScrollMotion = () => {
      rafId = 0;
      const y = window.scrollY || 0;

      // Pinned hero scroll-to-resolve progress (0 -> 1 over sticky track)
      const track = heroTrackRef.current;
      if (track) {
        const trackTop = track.offsetTop;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, (y - trackTop) / maxScroll));

        if (heroTypeRef.current) {
          const fadeOut = Math.max(0, Math.min(1, 1 - Math.max(0, progress - 0.04) / 0.56));
          const lift = -progress * 44;
          const scale = 1 - progress * 0.055;
          heroTypeRef.current.style.opacity = fadeOut.toFixed(3);
          heroTypeRef.current.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          heroTypeRef.current.style.pointerEvents = fadeOut < 0.15 ? 'none' : 'auto';
        }

        if (heroResolveRef.current) {
          const fadeIn = Math.max(0, Math.min(1, (progress - 0.36) / 0.28));
          const settleOut = Math.max(0, Math.min(1, 1 - Math.max(0, progress - 0.84) / 0.16));
          const opacity = fadeIn * settleOut;
          const rise = (1 - fadeIn) * 20;
          heroResolveRef.current.style.opacity = opacity.toFixed(3);
          heroResolveRef.current.style.transform = `translate3d(0, ${rise.toFixed(1)}px, 0)`;
        }

        if (heroHudRef.current) {
          heroHudRef.current.textContent =
            progress < 0.55 ? 'Scroll to resolve' : 'Continue to story';
        }
      }

      const picOffset = clampParallaxOffset(y, -0.02, 12);
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(0, ${picOffset.toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyScrollMotion);
      }
    };

    applyScrollMotion();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Pinned scroll-to-resolve monumental hero echoing Meet Bhojani */}
      <section
        ref={heroTrackRef}
        className="hero-sticky-track relative min-h-[185svh] bg-[#f6f5f1]"
      >
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden bg-[#f6f5f1] pt-24 pb-8 lg:pt-28 lg:pb-10">
          <MarketParticleCanvas />

          {/* Corner metadata strip */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col gap-1 px-6 font-mono text-[11px] tracking-[0.06em] text-[#525866] uppercase sm:flex-row sm:items-center sm:justify-between lg:px-10">
            <span className="tabular-nums">
              {PROFILE.location} · {PROFILE.coordinates}
            </span>
            <span>{PROFILE.availabilityShort}</span>
          </div>

          {/* Centered stacked display + scroll-resolved thesis statement */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1160px] place-items-center px-6">
            <div
              ref={heroTypeRef}
              data-parallax
              className="col-start-1 row-start-1 flex flex-col items-center py-10 text-center will-change-[transform,opacity] lg:py-14"
            >
              <p className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-[#525866] uppercase">
                Finance · Real Estate · Entrepreneurship
              </p>

              <h1 className="mt-5 text-[clamp(3.3rem,10.5vw,8.6rem)] leading-[0.94] font-bold tracking-[-0.045em] text-[#111318]">
                <span>{PROFILE.firstName} </span>
                <span className="font-editorial font-normal tracking-[-0.02em]">
                  {PROFILE.lastName}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-balance text-[clamp(1.05rem,1.8vw,1.28rem)] leading-[1.55] text-[#525866]">
                Ambition shaped by purpose. Currently studying at Liberty University, building
                enduring operations through Chef King&apos;s Table and thoughtful software like Math
                Compass and Daybook.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/about"
                  onClick={(e) => navClick(e, '/about')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#111318] px-7 py-3 text-[14px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  30 second summary
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#111318]/15 bg-white/90 px-7 py-3 text-[14px] font-medium text-[#111318] transition-colors hover:border-[#111318]/35 hover:bg-white"
                >
                  Résumé PDF
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href="#about-preview"
                className="mt-10 inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#525866] uppercase transition-colors hover:text-[#111318]"
              >
                <span>Or scroll for the story</span>
                <span aria-hidden="true" className="scroll-cue-line" />
              </a>
            </div>

            {/* Quiet statement resolved out of the drifting field mid-scroll */}
            <div
              ref={heroResolveRef}
              aria-hidden="true"
              className="pointer-events-none col-start-1 row-start-1 max-w-2xl text-center opacity-0 will-change-[transform,opacity]"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#1e2f47] uppercase">
                Operating Thesis
              </p>
              <p className="mt-4 text-balance text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.12] font-semibold tracking-[-0.03em] text-[#111318]">
                Ambition shaped by <span className="font-editorial font-normal">purpose.</span>
              </p>
              <p className="mt-3 text-[15px] text-[#525866]">
                Patience in capital. Rigor in operations. Software built to clarify.
              </p>
            </div>
          </div>

          {/* Bottom corner HUD matching reference site */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-2 px-6 font-mono text-[11px] tracking-[0.06em] text-[#525866] uppercase lg:px-10">
            <span>Chef King&apos;s Table · Est. 2020</span>
            <span ref={heroHudRef}>Scroll to resolve</span>
          </div>
        </div>
      </section>

      {/* Portrait-left / About-right band echoing Meet Bhojani's editorial flow */}
      <section
        id="about-preview"
        className="scroll-mt-24 border-t border-[#111318]/10 bg-[#f6f5f1] py-20 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div ref={portraitRef} data-parallax className="lg:col-span-5">
            <figure className="editorial-card overflow-hidden rounded-[28px] p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#1b222c]">
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/78 via-black/32 to-transparent"
                />
                <figcaption className="absolute right-4 bottom-4 left-4 text-[11.5px] leading-snug text-white/95">
                  {PROFILE.portraitCaption}
                </figcaption>
              </div>
            </figure>
          </div>

          <div data-scroll-speed="-0.02" className="reveal-item lg:col-span-7">
            <p className="font-mono text-[11.5px] tracking-[0.08em] text-[#1e2f47] uppercase">
              About
            </p>
            <h2 className="mt-3 text-balance text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-[#111318]">
              An entrepreneurial mindset,{' '}
              <span className="font-editorial font-normal">shaped by experience.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-[#525866]">
              <p>
                I&apos;m currently studying at Liberty University and building a foundation in
                finance, commercial real estate, and practical software. Since May 2020, I&apos;ve
                operated <strong className="text-[#111318]">Chef King&apos;s Table</strong>—growing
                jalapeños, refining Cowboy Candy and caramel sauce, and earning placement on the
                shelves of two independent local stores.
              </p>
              <p>
                When I see a gap in how people learn or stay organized, I build the tool I wish
                existed—from <strong className="text-[#111318]">Math Compass</strong> to{' '}
                <strong className="text-[#111318]">Daybook</strong>. I value honesty over hype,
                clear fundamentals, and work that holds up under scrutiny.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#111318]/10 pt-8 sm:grid-cols-4">
              {KEY_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="text-[clamp(1.45rem,2.4vw,1.95rem)] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#111318]">{m.label}</p>
                  <p className="mt-0.5 text-[11.5px] text-[#525866]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights: Daybook, No Music Is Inferior, Chef King's Table */}
      <section className="border-t border-[#111318]/10 bg-[#efeee9]/65 py-20 lg:py-24">
        <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
          <div data-scroll-speed="-0.025" className="reveal-item flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
                Key Highlights
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[#111318]">
                Selected work across <span className="font-editorial font-normal">three disciplines.</span>
              </h2>
            </div>
            <a
              href="/projects"
              onClick={(e) => navClick(e, '/projects')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#111318] hover:text-[#1e2f47]"
            >
              Explore projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {/* 1. Daybook */}
            <article data-scroll-speed="0.018" className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[24px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#f9fafb]">
                  <img
                    src="/assets/daybook-live.png"
                    alt="Daybook personal productivity workspace dashboard"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-4 font-mono text-[11px] tracking-[0.04em] text-[#1e2f47] uppercase">
                  01 · Software &amp; Productivity
                </p>
                <h3 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.02em] text-[#111318]">
                  Daybook
                </h3>
                <p className="font-editorial text-[19px] leading-snug text-[#525866]">
                  Building better daily systems.
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#525866]">
                  {PROJECTS.daybook.shortDesc}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#111318]/8 pt-4">
                <a
                  href="/projects/daybook"
                  onClick={(e) => navClick(e, '/projects/daybook')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1e2f47] hover:underline"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROJECTS.daybook.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#525866] hover:text-[#111318]"
                >
                  Explore Daybook
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* 2. No Music Is Inferior */}
            <article data-scroll-scale="true" className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[24px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl border border-[#111318]/12 bg-[#161c24] p-5 text-[#f6f5f1]">
                  <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.12em] text-[#f6f5f1]/70 uppercase">
                    <span>Working Paper · No. 01</span>
                    <span>Sep 2026</span>
                  </div>
                  <div>
                    <p className="font-editorial text-[24px] leading-[1.08] tracking-[-0.01em] text-[#f6f5f1]">
                      No Music Is Inferior
                    </p>
                    <p className="mt-1 text-[11.5px] text-[#f6f5f1]/72">
                      Taste, Difference, and Belonging in Music
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[9.5px] text-[#f6f5f1]/70">
                    <span>Patrick Scallon</span>
                    <span>1,200+ Track Archive</span>
                  </div>
                </div>
                <p className="mt-4 font-mono text-[11px] tracking-[0.04em] text-[#1e2f47] uppercase">
                  02 · Research Paper
                </p>
                <h3 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.02em] text-[#111318]">
                  No Music Is Inferior
                </h3>
                <p className="font-editorial text-[19px] leading-snug text-[#525866]">
                  Exploring identity through music.
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#525866]">
                  An independent working paper pairing psychology and sociology literature with a
                  1,200+ song Spotify archive to examine taste, difference, and belonging.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#111318]/8 pt-4">
                <a
                  href="/research/music"
                  onClick={(e) => navClick(e, '/research/music')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1e2f47] hover:underline"
                >
                  Read paper
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="font-mono text-[11.5px] text-[#525866]">7 pages · PDF</span>
              </div>
            </article>

            {/* 3. Chef King's Table */}
            <article data-scroll-speed="-0.018" className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[24px] p-5 transition-transform duration-200 hover:-translate-y-0.5">
              <div>
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#d5d6d8]">
                  <img
                    src={PROFILE.childhoodChefSrc}
                    alt={PROFILE.childhoodChefAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain object-center"
                  />
                </div>
                <p className="mt-4 font-mono text-[11px] tracking-[0.04em] text-[#1e2f47] uppercase">
                  03 · Entrepreneurship
                </p>
                <h3 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.02em] text-[#111318]">
                  Chef King&apos;s Table
                </h3>
                <p className="font-editorial text-[19px] leading-snug text-[#525866]">
                  From passion to enterprise.
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#525866]">
                  Specialty food venture built from homegrown jalapeños into Cowboy Candy and
                  caramel sauce—sold at farmers markets and stocked in two independent retail
                  stores.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#111318]/8 pt-4">
                <a
                  href="/experience"
                  onClick={(e) => navClick(e, '/experience')}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1e2f47] hover:underline"
                >
                  Read experience
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="font-mono text-[11.5px] text-[#525866]">Est. May 2020</span>
              </div>
            </article>
          </div>

          {/* Two preview banners linking to Research and Education */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <a
              href="/research"
              onClick={(e) => navClick(e, '/research')}
              data-scroll-x="-0.02"
              className="reveal-item group flex items-center justify-between gap-4 rounded-[24px] border border-[#111318]/10 bg-[#f6f5f1] p-7 transition-colors hover:border-[#1e2f47]/40"
            >
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">Research &amp; Publications</p>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                  Working papers &amp; original briefs
                </h3>
                <p className="mt-1.5 text-[14px] text-[#525866]">
                  Filterable by topic and type — two working papers, zero fabricated publications.
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
                aria-hidden="true"
              />
            </a>

            <a
              href="/education"
              onClick={(e) => navClick(e, '/education')}
              data-scroll-x="0.02"
              className="reveal-item group flex items-center justify-between gap-4 rounded-[24px] border border-[#111318]/10 bg-[#f6f5f1] p-7 transition-colors hover:border-[#1e2f47]/40"
            >
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">
                  Education &amp; Certifications
                </p>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                  Liberty University, TSU &amp; Project Destined
                </h3>
                <p className="mt-1.5 text-[14px] text-[#525866]">
                  Currently studying at Liberty University, New Farmer Academy, CRE Level I,
                  Google AI &amp; Claude Academy.
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* 8-row numbered Site Directory */}
      <section className="border-t border-[#111318]/10 bg-[#f6f5f1] py-20">
        <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
          <div data-scroll-speed="-0.025" className="reveal-item">
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
              Site Directory
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]">
              Explore every section{' '}
              <span className="font-editorial font-normal">individually.</span>
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#111318]/10 border-y border-[#111318]/10">
            {SITE_DIRECTORY.map((entry) => (
              <a
                key={entry.route}
                href={entry.route}
                onClick={(e) => navClick(e, entry.route)}
                className="reveal-item group grid grid-cols-[44px_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-white/60 sm:px-3"
              >
                <span className="font-mono text-[13px] text-[#1e2f47] tabular-nums">
                  {entry.num}
                </span>
                <div className="sm:flex sm:items-baseline sm:gap-6">
                  <span className="text-[18px] font-medium tracking-[-0.015em] text-[#111318] transition-colors group-hover:text-[#1e2f47] sm:w-64 sm:shrink-0">
                    {entry.label}
                  </span>
                  <span className="mt-0.5 block text-[14px] text-[#525866] sm:mt-0">
                    {entry.desc}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};
