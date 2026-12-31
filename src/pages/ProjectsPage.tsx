import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { RoutePath } from '../utils/router';

interface ProjectsPageProps {
  onNavigate: (path: RoutePath) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header data-scroll-speed="-0.025" className="reveal-item max-w-3xl">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Projects &amp; Case Studies
          </p>
          <h1 className="mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] font-semibold tracking-[-0.038em] text-[#111318]">
            From curiosity to <span className="font-editorial font-normal">creation.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-[#525866]">
            Two flagship software projects born from personal need—each documented with verified
            live scope kept cleanly distinct from planned future capabilities.
          </p>
        </header>

        <div className="mt-14 space-y-10">
          {/* Math Compass */}
          <article data-scroll-scale="true" className="reveal-item editorial-card overflow-hidden rounded-[30px] p-6 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-10">
            <div data-scroll-speed="-0.02" className="flex items-center overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#f9fafb] lg:col-span-6">
              <img
                src="/assets/math-compass-live.png"
                alt="Math Compass Studio home dashboard showing 10 course tracks, study calendar, and AI Math Coach waveform"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-6 flex flex-col justify-between lg:col-span-6 lg:mt-0">
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">
                  01 · EdTech &amp; AI-Assisted Learning
                </p>
                <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]">
                  Math Compass
                </h2>
                <p className="font-editorial mt-2 text-[22px] leading-snug text-[#111318]/85">
                  &ldquo;{PROJECTS.mathCompass.guidingQuestion}&rdquo;
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#525866]">
                  10 mathematics tracks covering 50 lessons, adaptive diagnostic checkup, worked
                  examples, mistakes review queue, 33 formulas with 13 interactive calculators, and
                  context-aware AI Math Coach.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#111318]/8 pt-5">
                <a
                  href="/projects/math-compass"
                  onClick={(e) => nav(e, '/projects/math-compass')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  Read full case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROJECTS.mathCompass.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  Explore Math Compass
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Daybook */}
          <article data-scroll-scale="true" className="reveal-item editorial-card overflow-hidden rounded-[30px] p-6 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-10">
            <div data-scroll-speed="0.02" className="flex items-center overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#f9fafb] lg:col-span-6">
              <img
                src="/assets/daybook-live.png"
                alt="Daybook Today dashboard showing daily briefing, progress ring, priorities, schedule, workout planner, and skincare routine"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-6 flex flex-col justify-between lg:col-span-6 lg:mt-0">
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">
                  02 · Personal Productivity &amp; AI Workspace
                </p>
                <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]">
                  Daybook
                </h2>
                <p className="mt-1 font-mono text-[12px] text-[#525866]">
                  {PROJECTS.daybook.tagline}
                </p>
                <p className="font-editorial mt-3 text-[21px] leading-snug text-[#111318]/85">
                  &ldquo;{PROJECTS.daybook.guidingQuestion}&rdquo;
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#525866]">
                  An integrated personal productivity workspace with an intelligent AI assistant—
                  uniting Today briefings, Focus Command Center, Calendar conflict detection,
                  Content Planner, Health routines, and Quick Capture.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#111318]/8 pt-5">
                <a
                  href="/projects/daybook"
                  onClick={(e) => nav(e, '/projects/daybook')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  Read full case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROJECTS.daybook.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  Explore Daybook
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        <p className="mt-10 text-[13.5px] text-[#525866]">
          Note: Chess credentials (Arena Candidate Master, ACM) and Free Chess Lessons are listed
          under{' '}
          <a
            href="/interests"
            onClick={(e) => nav(e, '/interests')}
            className="font-medium text-[#111318] underline hover:text-[#1e2f47]"
          >
            Personal Interests
          </a>{' '}
          rather than featured software case studies.
        </p>
      </div>
    </div>
  );
};
