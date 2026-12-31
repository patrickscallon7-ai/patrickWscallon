import React from 'react';
import { HeartHandshake } from 'lucide-react';
import { CareerTimeline } from '../components/CareerTimeline';
import { CKT_PROGRESSION, PROFILE, PROJECT_DESTINED_SKILLS } from '../data/portfolioData';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 lg:pt-30">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-8">
        <header data-scroll-speed="-0.025" className="reveal-item max-w-4xl">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Professional Experience
          </p>
          <h1 className="mt-3 text-balance text-[clamp(2.5rem,5.2vw,4.1rem)] leading-[1.0] font-semibold tracking-[-0.036em] text-[#111318]">
            A foundation built{' '}
            <span className="font-editorial font-normal">through experience.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#525866]">
            From agricultural operations and retail negotiation to adaptive recreation, commercial
            real estate training, and applied software.
          </p>
        </header>

        {/* Section 1: Interactive Career Progression Chart */}
        <div className="mt-10">
          <CareerTimeline />
        </div>

        {/* Section 2: Spacious Readable Experience Cards (complete without interacting with chart) */}
        <div className="mt-16 space-y-8">
          {/* Chef King's Table (preserved format + 4-stage progression grid) */}
          <article
            data-scroll-scale="true"
            className="reveal-item editorial-card rounded-[28px] p-6 sm:p-9"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px] text-[#525866] tabular-nums">
                  <span>May 2020 – Present</span>
                  <span>Scotts Hill, TN</span>
                </div>

                <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]">
                  Chef King&apos;s Table
                </h2>
                <p className="mt-1 text-[15px] font-medium text-[#1e2f47]">
                  Founder &amp; Operator · Specialty Value-Added Food Business
                </p>

                <p className="mt-4 text-[16px] leading-relaxed font-medium text-[#111318]">
                  What started as a childhood love of cooking grew into a farm-to-table specialty
                  food business—turning homegrown jalapeños into Cowboy Candy and specialty caramel
                  sauce stocked in two independent retail stores.
                </p>

                <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
                  Over six-plus years of continuous operation, the venture evolved from early
                  kitchen curiosity and backyard cultivation into a repeatable small-batch business
                  centered on product development, farmers&apos; market sales, disciplined quality
                  control, branding, and direct retail placement.
                </p>

                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#111318]/90">
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]" />
                    <span>
                      Managed full-cycle agricultural cultivation, harvesting, product formulation,
                      and quality control for Cowboy Candy and specialty caramel sauce.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]" />
                    <span>
                      Designed packaging, branding, pricing, and direct marketing while building
                      customer relationships face to face at farmers&apos; markets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]" />
                    <span>
                      Personally contacted independent retailers, pitched product positioning, and
                      placed Cowboy Candy on the shelves of <strong>two local stores</strong>.
                    </span>
                  </li>
                </ul>
              </div>

              <figure className="mx-auto w-full max-w-[360px] rounded-[24px] border border-[#111318]/10 bg-[#f6f5f1] p-3 lg:col-span-5 lg:ml-auto lg:max-w-none">
                <div className="overflow-hidden rounded-[18px] bg-[#efeee9]">
                  <img
                    src={PROFILE.childhoodChefSrc}
                    alt={PROFILE.childhoodChefAlt}
                    referrerPolicy="no-referrer"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 px-1.5 pb-1 text-center font-editorial text-[16.5px] leading-snug text-[#111318]/85">
                  &ldquo;{PROFILE.childhoodChefCaption}&rdquo;
                </figcaption>
              </figure>
            </div>

            {/* 4-stage progression grid */}
            <div className="mt-7 grid gap-4 border-t border-[#111318]/10 pt-7 sm:grid-cols-2 lg:grid-cols-4">
              {CKT_PROGRESSION.map((stage) => (
                <div key={stage.step} className="rounded-2xl bg-[#f6f5f1] p-5">
                  <p className="font-mono text-[11.5px] font-medium text-[#1e2f47] tabular-nums">
                    {stage.step} · Stage
                  </p>
                  <h3 className="mt-2 text-[15.5px] font-semibold tracking-[-0.015em] text-[#111318]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#525866]">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-5 border-t border-[#111318]/10 pt-6 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-10">
                <div>
                  <p className="font-mono text-[22px] font-medium text-[#111318] tabular-nums">
                    2020
                  </p>
                  <p className="text-[12px] text-[#525866]">Founded</p>
                </div>
                <div>
                  <p className="font-mono text-[22px] font-medium text-[#111318] tabular-nums">
                    2
                  </p>
                  <p className="text-[12px] text-[#525866]">Retail stores</p>
                </div>
                <div>
                  <p className="font-mono text-[22px] font-medium text-[#111318] tabular-nums">
                    6+ yrs
                  </p>
                  <p className="text-[12px] text-[#525866]">Active operations</p>
                </div>
              </div>

              <p className="font-mono text-[12px] text-[#525866]">
                Entrepreneurship · Negotiation · Operations · Business Strategy
              </p>
            </div>
          </article>

          {/* Dedicated Community Impact Section (Nashville Parks + Informal Support -> Math Compass) */}
          <section
            id="community-impact"
            aria-labelledby="community-impact-heading"
            data-scroll-speed="0.018"
            className="reveal-item rounded-[28px] border border-[#1e2f47]/15 bg-[#efeee9] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.05em] text-[#1e2f47] uppercase">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>Community Impact</span>
              </div>
              <span className="font-mono text-[11.5px] text-[#525866] tabular-nums">
                May 2025 – August 2025 · Nashville, TN
              </span>
            </div>

            <h2
              id="community-impact-heading"
              className="mt-3 text-[clamp(1.75rem,3.2vw,2.45rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              Service, inclusion &amp;{' '}
              <span className="font-editorial font-normal">accessible opportunity.</span>
            </h2>

            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-[15px] leading-[1.7] text-[#111318]/90 lg:col-span-7">
                <p>
                  From <strong>May to August 2025</strong>, I served as an{' '}
                  <strong>Adaptive Recreation Program Assistant</strong> with{' '}
                  <strong>Nashville Parks and Recreation</strong>, supporting adults with
                  developmental disabilities across aquatic and community recreation programs.
                </p>
                <p className="text-[#525866]">
                  Alongside that formal seasonal role, I also bring{' '}
                  <strong className="text-[#111318]">
                    approximately three additional years of informal support experience
                  </strong>
                  . Keeping both experiences distinct honors accurate employment dates while
                  reflecting years of steady hands-on responsibility.
                </p>
                <p className="text-[#525866]">
                  Working alongside participants taught me patience, empathy, responsibility, and
                  how thoughtful adjustments unlock real inclusion. That same belief directly
                  motivated me to build <strong className="text-[#111318]">Math Compass</strong>—an
                  accessible learning environment where students can strengthen their foundations at
                  their own pace without feeling left behind.
                </p>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl bg-[#f6f5f1] p-5">
                  <p className="font-mono text-[11px] font-medium tracking-[0.05em] text-[#1e2f47] uppercase">
                    Formal Seasonal Role
                  </p>
                  <p className="mt-1.5 text-[15px] font-semibold text-[#111318]">
                    Nashville Parks and Recreation
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#525866]">
                    Taught rules clearly, demonstrated activities, adapted hands-on support,
                    supervised pool and community environments safely, and resolved conflicts calmly.
                  </p>
                </div>
                <div className="rounded-2xl bg-[#f6f5f1] p-5">
                  <p className="font-mono text-[11px] font-medium tracking-[0.05em] text-[#525866] uppercase">
                    Separate Context — Informal Support
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#525866]">
                    Approximately three additional years of informal disability support prior to
                    formal paid employment—listed separately to avoid blending informal experience
                    with formal dates.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* TSU New Farmer Academy */}
          <article
            data-scroll-speed="-0.015"
            className="reveal-item editorial-card rounded-[28px] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px] text-[#525866]">
              <span>Agricultural Business Training</span>
              <span className="text-[#1e2f47]">Youngest Graduate</span>
            </div>
            <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#111318]">
              Tennessee State University — New Farmer Academy
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#1e2f47]">
              Program Graduate · Agricultural Production &amp; Small-Farm Planning
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#525866]">
              Completed Tennessee State University&apos;s New Farmer Academy as the youngest
              participant to graduate, formalizing production planning, cost discipline, and
              value-added food execution applied directly back into Chef King&apos;s Table.
            </p>
          </article>

          {/* Project Destined — Commercial Real Estate Fundamentals Level I */}
          <article
            data-scroll-scale="true"
            className="reveal-item editorial-card rounded-[28px] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px] text-[#525866]">
              <span>Completed Industry Training (Not an Internship)</span>
              <span className="text-[#1e2f47]">Level I Completed · December 2026</span>
            </div>

            <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#111318]">
              Project Destined
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#1e2f47]">
              Commercial Real Estate Fundamentals · Level I
            </p>

            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#525866]">
              Hands-on industry training focused on evaluating commercial properties, researching
              markets, and understanding the financial drivers behind real estate investments. Only
              Level I is claimed as completed.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROJECT_DESTINED_SKILLS.map((skill) => (
                <div key={skill.title} className="rounded-2xl bg-[#f6f5f1] p-5">
                  <h3 className="text-[15px] font-semibold text-[#111318]">{skill.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#525866]">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Technology & AI Building */}
          <article
            data-scroll-speed="0.015"
            className="reveal-item editorial-card rounded-[28px] p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px] text-[#525866]">
              <span>Software Engineering &amp; Applied AI</span>
              <span className="text-[#1e2f47]">2026 – Present</span>
            </div>
            <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.03em] text-[#111318]">
              Independent Product Building &amp; AI Credentials
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#1e2f47]">
              Creator of Math Compass &amp; Daybook
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#525866]">
              Designed and shipped full-stack educational and productivity applications using React,
              TypeScript, Vite, Tailwind CSS, Firebase, and human-in-the-loop AI workflows—backed by
              completed credentials in Google AI Professional Certificate, Google AI Essentials, and
              eight Claude Academy courses (6 verified badges).
            </p>
          </article>
        </div>
      </div>
    </div>
  );
};
