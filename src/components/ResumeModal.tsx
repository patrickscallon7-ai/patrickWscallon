import React, { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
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
    const ok = await triggerPdfDownload(PROFILE.resumePdfUrl, 'Patrick-Scallon-Resume.pdf');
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
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[#111318]/12 bg-[#f6f5f1] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#111318]/10 pb-4">
          <h2 id="resume-modal-title" className="text-[18px] font-semibold text-[#111318]">
            Résumé Preview — {PROFILE.fullName}
          </h2>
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
              aria-label="Close résumé preview"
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

        {/* Clean Printable Sheet */}
        <article className="mt-6 rounded-2xl border border-[#111318]/10 bg-white p-6 text-[#111318] sm:p-8">
          <div className="border-b border-[#111318]/12 pb-5">
            <h3 className="text-[30px] font-semibold tracking-[-0.03em]">
              Patrick <span className="font-editorial font-normal">Scallon</span>
            </h3>
            <p className="mt-1.5 font-mono text-[12px] text-[#525866] tabular-nums">
              {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#525866]">
              Currently studying at Liberty University. Entrepreneur and aspiring finance and real
              estate professional focused on commercial property fundamentals and practical software.
            </p>
          </div>

          <section className="mt-6">
            <h4 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
              Experience
            </h4>
            <div className="mt-3 space-y-4">
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">Chef King&apos;s Table — Founder &amp; Operator</p>
                  <span className="font-mono text-[12px] text-[#525866]">May 2020 – Present</span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#525866]">
                  Built a specialty food venture from homegrown jalapeños into Cowboy Candy and
                  specialty caramel sauce. Handled cultivation, harvesting, QC, packaging, branding,
                  pricing, farmers-market sales, and commercial retail placement in two local
                  independent stores.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">
                    Nashville Parks and Recreation — Adaptive Recreation Program Assistant
                  </p>
                  <span className="font-mono text-[12px] text-[#525866]">May 2025 – Aug 2025</span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#525866]">
                  Formal seasonal role supporting adults with developmental disabilities across
                  aquatic and community programs. Separately preceded by approximately three years
                  of informal disability support.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-6 border-t border-[#111318]/10 pt-5">
            <h4 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
              Education, Training &amp; Certifications
            </h4>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#111318]">
              <li>
                <strong>Liberty University</strong> — Currently studying
              </li>
              <li>
                <strong>Tennessee State University</strong> — New Farmer Academy Graduate (youngest
                participant to complete)
              </li>
              <li>
                <strong>Project Destined</strong> — Commercial Real Estate Fundamentals Level I
                (Completed Industry Training, not an internship · December 2026)
              </li>
              <li>
                <strong>Google AI Professional Certificate</strong> — Completed (Dec 9, 2026 · 8
                courses via Coursera)
              </li>
              <li>
                <strong>Google AI Essentials</strong> — Completed Specialization (Nov 29, 2026 · 5
                courses via Coursera)
              </li>
              <li>
                <strong>Claude Academy</strong> — 8 courses, 75 lessons, Estimated duration: 14 hours
                15 minutes · 6 completion badges &amp; 2 additional completed courses (Dec 29–30, 2026)
              </li>
            </ul>
          </section>

          <section className="mt-6 border-t border-[#111318]/10 pt-5">
            <h4 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
              Selected Software Builds
            </h4>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#525866]">
              <li>
                <strong className="text-[#111318]">Math Compass (2026):</strong> 10 mathematics
                tracks (50 lessons), adaptive diagnostic checkup, 33 formulas (13 interactive
                calculators), worked examples, and context-aware AI Math Coach.
              </li>
              <li>
                <strong className="text-[#111318]">Daybook (2026):</strong> Integrated personal
                productivity workspace combining Today briefing, an Intelligent Personal Assistant
                with approval-gated Planner actions, Focus Command Center, Calendar, and Health
                routines.
              </li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
};
