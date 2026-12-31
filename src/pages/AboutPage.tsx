import React, { useState } from 'react';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { ResumeModal } from '../components/ResumeModal';
import { KEY_METRICS, PROFILE, TERM_SHEET_ROWS } from '../data/portfolioData';

import { triggerPdfDownload } from '../utils/downloadPdf';

export const AboutPage: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  const handleDownload = async () => {
    const ok = await triggerPdfDownload(PROFILE.resumePdfUrl, 'Patrick-Scallon-Resume.pdf');
    setDownloadNote(
      ok
        ? 'Download started. If preview mode blocks downloads, click Preview to print or save.'
        : 'Direct download unavailable here. Click Preview to print or save as PDF.'
    );
    window.setTimeout(() => setDownloadNote(null), 5000);
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header className="reveal-item max-w-3xl" data-scroll-speed="-0.025">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            About Me
          </p>
          <h1 className="mt-3 text-[clamp(2.5rem,5.2vw,4.3rem)] leading-[0.98] font-semibold tracking-[-0.038em] text-[#111318]">
            The perspective <span className="font-editorial font-normal">behind the work.</span>
          </h1>
        </header>

        {/* Editorial two-column revised introduction */}
        <div className="reveal-item mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#111318]/90 lg:col-span-6">
            <p>
              I&apos;m <strong>Patrick Scallon</strong>, a student, entrepreneur and builder with a
              growing interest in finance, real estate and technology. I&apos;ve always enjoyed
              understanding how things work, but what interests me most is taking what I&apos;ve
              learned and turning it into something useful.
            </p>
            <p className="text-[#525866]">
              My introduction to entrepreneurship began in 2020 with{' '}
              <strong className="text-[#111318]">Chef King&apos;s Table</strong>. Growing peppers,
              developing products and eventually getting my Cowboy Candy into two independent retail
              stores taught me more about business than a textbook alone could. It showed me the
              importance of persistence, building relationships and being willing to learn from
              mistakes.
            </p>
            <p className="text-[#525866]">
              Growing up as a Gold Star child also shaped my perspective. Frequent changes in my
              educational environment left gaps in my learning, inspiring me to create{' '}
              <strong className="text-[#111318]">Math Compass</strong>, a platform that helps
              students learn mathematics at their own pace. Similarly,{' '}
              <strong className="text-[#111318]">Daybook</strong> began with my own desire to become
              more disciplined and organized in everyday life. Both projects reflect my belief that
              technology should solve real problems.
            </p>
          </div>
          <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#525866] lg:col-span-6">
            <p>
              My experience supporting adults with disabilities through adaptive recreation has also
              taught me the importance of patience, empathy and making opportunities accessible to
              others.
            </p>
            <p>
              Academically, I am continuing my education through{' '}
              <strong className="text-[#111318]">Liberty</strong> while developing my knowledge of
              commercial real estate, investment and artificial intelligence. My long-term ambition
              is to build a career in global real estate and private equity, combining
              entrepreneurship with an international perspective.
            </p>
            <p>
              Outside of my professional interests, you will often find me reading, playing chess,
              listening to classical music or exploring new cultures. I&apos;m still learning,
              challenging myself and discovering what I can build next. Ultimately, I want the work
              I do to create value beyond myself.
            </p>
          </div>
        </div>

        {/* 4-column verified accomplishments band */}
        <section className="reveal-item mt-16 grid grid-cols-2 gap-6 border-y border-[#111318]/10 py-10 lg:grid-cols-4">
          {KEY_METRICS.map((m) => (
            <div key={m.label}>
              <p className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums">
                {m.value}
              </p>
              <p className="mt-1 text-[14px] font-medium text-[#111318]">{m.label}</p>
              <p className="mt-0.5 text-[12.5px] text-[#525866]">{m.detail}</p>
            </div>
          ))}
        </section>

        {/* Rounded Investment Term-Sheet Summary Card */}
        <section
          id="term-sheet"
          aria-labelledby="term-sheet-heading"
          className="reveal-item scroll-mt-28 editorial-card mt-16 rounded-[30px] p-6 sm:p-10"
          data-scroll-scale="true"
        >
          <div className="flex flex-col gap-6 border-b border-[#111318]/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.06em] text-[#1e2f47] uppercase">
                Executive Summary
              </p>
              <h2
                id="term-sheet-heading"
                className="mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]"
              >
                Term sheet: <span className="font-editorial font-normal">Patrick Scallon</span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-2 md:items-end">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#111318] px-5 py-2 text-[13px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download résumé PDF
                </button>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-2 text-[13px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview
                </button>
                <a
                  href={PROFILE.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-full border border-[#111318]/15 bg-white px-5 py-2 text-[13px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              {downloadNote && (
                <p className="font-mono text-[11px] text-[#1e2f47]">{downloadNote}</p>
              )}
            </div>
          </div>

          <dl className="divide-y divide-[#111318]/8">
            {TERM_SHEET_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid gap-1.5 py-4 sm:grid-cols-[200px_1fr] sm:gap-6 sm:py-5"
              >
                <dt className="font-mono text-[12px] font-medium text-[#525866] uppercase">
                  {row.label}
                </dt>
                <dd className="text-[15px] leading-relaxed text-[#111318]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};
