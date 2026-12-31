import React, { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import {
  CKT_PROGRESSION,
  KEY_METRICS,
  PROFILE,
  PROJECT_DESTINED_SKILLS,
  PROJECTS,
} from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';

interface PortfolioModalProps {
  open: boolean;
  onClose: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ open, onClose }) => {
  const [downloadState, setDownloadState] = useState<'idle' | 'done' | 'error'>('idle');

  useEffect(() => {
    if (!open) return;
    setDownloadState('idle');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = async () => {
    const ok = await triggerPdfDownload(
      PROFILE.portfolioPdfUrl,
      'Patrick-Scallon-Portfolio.pdf'
    );
    setDownloadState(ok ? 'done' : 'error');
    if (ok) {
      window.setTimeout(() => setDownloadState('idle'), 2600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[#111318]/12 bg-[#f6f5f1] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#111318]/10 pb-4">
          <div>
            <h2 id="portfolio-modal-title" className="text-[18px] font-semibold text-[#111318]">
              Full Portfolio Dossier — {PROFILE.fullName}
            </h2>
            <p className="text-[12px] text-[#525866]">
              3-page printable overview · Download PDF or use Print / Save as PDF
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-4 py-2 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
            >
              {downloadState === 'done' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {downloadState === 'done' ? 'Downloaded' : 'Download PDF'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-2 text-[12.5px] font-medium text-[#111318] transition-colors hover:bg-[#efeee9]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portfolio preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111318]/15 bg-white text-[#111318] hover:bg-[#efeee9]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {downloadState === 'error' && (
          <p className="no-print mt-3 rounded-xl bg-[#efeee9] px-4 py-2 text-[12.5px] text-[#7c2d36]">
            Direct file download was blocked by the preview frame. Use &ldquo;Print / Save
            PDF&rdquo; above or download from the standalone site URL.
          </p>
        )}

        <div className="mt-6 space-y-6">
          {/* Page 1: Cover & Summary */}
          <article className="rounded-2xl border border-[#111318]/10 bg-white p-7 text-[#111318] sm:p-9">
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#1e2f47] uppercase">
              Full Portfolio Dossier · Page 1 of 3
            </p>
            <h3 className="mt-3 text-[36px] leading-none font-semibold tracking-[-0.035em]">
              Patrick <span className="font-editorial font-normal">Scallon</span>
            </h3>
            <p className="mt-2 font-mono text-[12px] text-[#525866] tabular-nums">
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-[#525866]">
              Currently studying at Liberty University. Aspiring finance and real estate
              professional, founder of Chef King&apos;s Table, and software builder behind Math
              Compass and Daybook.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#111318]/10 py-5 sm:grid-cols-4">
              {KEY_METRICS.map((m) => (
                <div key={m.label}>
                  <p className="text-[20px] font-semibold tracking-[-0.02em] text-[#111318] tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-[12px] font-medium text-[#111318]">{m.label}</p>
                  <p className="text-[11px] text-[#525866]">{m.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                '01. Background & Executive Term Sheet',
                "02. Chef King's Table & Nashville Parks",
                '03. Project Destined CRE Fundamentals Level I',
                '04. Case Study — Math Compass',
                '05. Case Study — Daybook',
                '06. Research Library & Favorite Books',
              ].map((line) => (
                <p key={line} className="font-mono text-[12px] text-[#525866]">
                  {line}
                </p>
              ))}
            </div>
          </article>

          {/* Page 2: Experience & Credentials */}
          <article className="rounded-2xl border border-[#111318]/10 bg-white p-7 text-[#111318] sm:p-9">
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#1e2f47] uppercase">
              Experience &amp; Credentials · Page 2 of 3
            </p>
            <h4 className="mt-3 text-[22px] font-semibold tracking-[-0.02em]">
              Chef King&apos;s Table (May 2020 – Present)
            </h4>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#525866]">
              Specialty value-added food venture started in May 2020 in Scotts Hill, TN, turning
              homegrown jalapeños into Cowboy Candy and specialty caramel sauce stocked in two
              independent local stores.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CKT_PROGRESSION.map((stage) => (
                <div key={stage.step} className="rounded-xl bg-[#f6f5f1] p-4">
                  <p className="font-mono text-[11px] text-[#1e2f47]">Stage {stage.step}</p>
                  <p className="mt-1 text-[13.5px] font-semibold">{stage.title}</p>
                  <p className="mt-1 text-[12px] text-[#525866]">{stage.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#111318]/10 pt-5">
              <h4 className="text-[18px] font-semibold">
                Nashville Parks and Recreation (May 2025 – Aug 2025)
              </h4>
              <p className="mt-1 text-[13px] leading-relaxed text-[#525866]">
                Adaptive Recreation Program Assistant supporting adults with developmental
                disabilities across aquatic and community programs. Separately preceded by
                approximately three years of informal disability support.
              </p>
            </div>

            <div className="mt-6 border-t border-[#111318]/10 pt-5">
              <h4 className="text-[18px] font-semibold">
                Project Destined — Commercial Real Estate Fundamentals Level I
              </h4>
              <p className="mt-1 text-[12px] font-mono text-[#1e2f47]">
                Completed Industry Training (Not an Internship) · December 2026
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {PROJECT_DESTINED_SKILLS.map((s) => (
                  <p key={s.title} className="text-[12.5px] text-[#525866]">
                    <strong className="text-[#111318]">{s.title}:</strong> {s.detail}
                  </p>
                ))}
              </div>
              <div className="mt-4 border-t border-[#111318]/10 pt-3 text-[12.5px] text-[#525866]">
                <p>
                  <strong className="text-[#111318]">Google AI Professional Certificate</strong> —
                  Dec 9, 2026 (8 courses, Coursera ID: FOT9CGF0VTC9)
                </p>
                <p className="mt-1">
                  <strong className="text-[#111318]">Google AI Essentials</strong> — Nov 29, 2026
                  (5 courses, Coursera ID: 3AWD44P0QX96)
                </p>
                <p className="mt-1">
                  <strong className="text-[#111318]">Claude Academy</strong> — 8 courses, 75
                  lessons, Estimated duration: 14 hours 15 minutes · 6 completion badges (Dec
                  29–30, 2026)
                </p>
              </div>
            </div>
          </article>

          {/* Page 3: Featured Builds & Reading */}
          <article className="rounded-2xl border border-[#111318]/10 bg-white p-7 text-[#111318] sm:p-9">
            <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#1e2f47] uppercase">
              Software Builds &amp; Interests · Page 3 of 3
            </p>
            <div className="mt-4 space-y-5">
              <div>
                <h4 className="text-[20px] font-semibold">Math Compass</h4>
                <p className="mt-1 text-[13px] leading-relaxed text-[#525866]">
                  {PROJECTS.mathCompass.storyParagraphs[0]}
                </p>
                <p className="mt-2 font-mono text-[11.5px] text-[#1e2f47]">
                  10 tracks (50 lessons) · Adaptive diagnostic · 33 formulas · AI Math Coach
                </p>
              </div>
              <div className="border-t border-[#111318]/10 pt-5">
                <h4 className="text-[20px] font-semibold">Daybook</h4>
                <p className="mt-1 text-[13px] leading-relaxed text-[#525866]">
                  {PROJECTS.daybook.storyParagraphs[0]}
                </p>
                <p className="mt-2 font-mono text-[11.5px] text-[#1e2f47]">
                  Today dashboard · Intelligent Personal Assistant (approval-gated Planner) ·
                  Calendar · Fitness · Skincare · Career · Planned multi-model router
                </p>
              </div>
              <div className="border-t border-[#111318]/10 pt-5">
                <h4 className="text-[16px] font-semibold">My Three Favorite Books</h4>
                <ul className="mt-2 space-y-1.5 text-[13px] text-[#525866]">
                  <li>
                    <strong className="text-[#111318]">The Psychology of Money</strong> — Morgan
                    Housel
                  </li>
                  <li>
                    <strong className="text-[#111318]">The Black Swan</strong> — Nassim Nicholas
                    Taleb
                  </li>
                  <li>
                    <strong className="text-[#111318]">The Courage to Be Disliked</strong> — Ichiro
                    Kishimi and Fumitake Koga
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
