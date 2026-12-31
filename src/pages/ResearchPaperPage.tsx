import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Music,
} from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import { WORKING_PAPERS } from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';
import type { RoutePath } from '../utils/router';

interface ResearchPaperPageProps {
  paperKey: 'music' | 'ralph-lauren';
  onNavigate: (path: RoutePath) => void;
}

export const ResearchPaperPage: React.FC<ResearchPaperPageProps> = ({ paperKey, onNavigate }) => {
  const paper = WORKING_PAPERS[paperKey];
  const otherPaper = WORKING_PAPERS[paperKey === 'music' ? 'ralph-lauren' : 'music'];
  const [viewerOpen, setViewerOpen] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'done' | 'error'>('idle');

  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleDownload = async () => {
    const ok = await triggerPdfDownload(paper.pdfUrl, paper.downloadFilename);
    setDownloadState(ok ? 'done' : 'error');
    if (ok) {
      window.setTimeout(() => setDownloadState('idle'), 2800);
    }
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1040px] px-6 lg:px-8">
        <a
          href="/research"
          onClick={(e) => nav(e, '/research')}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#525866] transition-colors hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Research &amp; Publications
        </a>

        <header className="reveal-item mt-6 max-w-4xl" data-scroll-speed="-0.02">
          <p className="font-mono text-[11.5px] tracking-[0.06em] text-[#1e2f47] uppercase">
            {paper.journalVolume ? `${paper.journalVolume} · ` : ''}
            {paper.category} · {paper.pageCount}
          </p>
          <h1 className="mt-3 text-balance text-[clamp(2.2rem,5vw,3.9rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[#111318]">
            {paper.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[12px] text-[#525866]">
            <span>Author: {paper.author}</span>
            <span>Date: {paper.date}</span>
            <span className="text-[#7c2d36]">{paper.statusNote}</span>
          </div>
          {paper.dateDiscrepancyNote && (
            <p className="mt-5 max-w-3xl rounded-xl border border-[#7c2d36]/20 bg-[#7c2d36]/[0.045] px-4 py-3 text-[13px] leading-relaxed text-[#7c2d36]">
              {paper.dateDiscrepancyNote}
            </p>
          )}
          <p className="mt-6 max-w-3xl text-[16.5px] leading-[1.7] text-[#525866]">
            {paper.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111318] px-6 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Read Full Paper
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] transition-colors hover:bg-[#efeee9]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloadState === 'done' ? 'Download Started' : 'Download PDF'}
            </button>

            {paper.playlistWebUrl && (
              <a
                href={paper.playlistWebUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#1e2f47]/30 bg-[#1e2f47]/6 px-5 py-2.5 text-[13.5px] font-medium text-[#1e2f47] transition-colors hover:bg-[#1e2f47] hover:text-white"
              >
                <Music className="h-4 w-4" aria-hidden="true" />
                {paper.playlistLabel ?? 'Listen to the Research Playlist'}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {paper.playlistAppUri && (
            <p className="mt-3 font-mono text-[11.5px] text-[#525866]">
              Prefer the desktop or mobile app?{' '}
              <a
                href={paper.playlistAppUri}
                className="underline decoration-[#111318]/25 underline-offset-4 hover:text-[#111318]"
              >
                Open directly in Spotify
              </a>{' '}
              (falls back cleanly via the web button above).
            </p>
          )}

          {downloadState === 'error' && (
            <p className="mt-3 font-mono text-[12px] text-[#7c2d36]">
              Direct download was blocked in this preview frame. Click &ldquo;Read Full Paper&rdquo;
              and use &ldquo;Open in New Tab&rdquo; to save the PDF.
            </p>
          )}
        </header>

        {/* Key Facts Grid */}
        <section
          className="reveal-item mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          data-scroll-scale="true"
        >
          {paper.highlights.map((item) => (
            <div
              key={item.label}
              className="editorial-card rounded-[20px] p-5"
            >
              <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#525866] uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 text-[15px] leading-snug font-semibold text-[#111318]">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Editorial Summary Sections */}
        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {paper.sections.map((section, idx) => (
            <article
              key={section.heading}
              data-scroll-speed={idx === 1 ? '-0.015' : '0.018'}
              className="reveal-item editorial-card rounded-[24px] p-6 sm:p-7"
            >
              <p className="font-mono text-[11px] text-[#1e2f47]">
                0{idx + 1} · Overview
              </p>
              <h2 className="mt-2 text-[19px] font-semibold tracking-[-0.02em] text-[#111318]">
                {section.heading}
              </h2>
              <p className="mt-3 text-[14px] leading-[1.68] text-[#525866]">
                {section.body}
              </p>
            </article>
          ))}
        </section>

        {/* Working Paper Status & Limitations */}
        <section className="reveal-item mt-10 rounded-[24px] border border-[#111318]/10 bg-[#efeee9] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] tracking-[0.06em] text-[#7c2d36] uppercase">
                Classification &amp; Limitations
              </p>
              <p className="mt-2 text-[14.5px] leading-[1.68] text-[#262b35]">
                {paper.limitationsNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-2 font-mono text-[12px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Inspect PDF
            </button>
          </div>
        </section>

        {/* Cross-link to the other working paper */}
        <section className="reveal-item mt-12 border-t border-[#111318]/10 pt-8">
          <p className="font-mono text-[11px] tracking-[0.06em] text-[#525866] uppercase">
            Next Working Paper
          </p>
          <a
            href={otherPaper.route}
            onClick={(e) => nav(e, otherPaper.route)}
            className="group mt-3 flex items-center justify-between gap-4 rounded-[22px] border border-[#111318]/10 bg-white/75 p-6 transition-colors hover:border-[#1e2f47]/40"
          >
            <div>
              <p className="font-mono text-[11px] text-[#1e2f47]">
                {otherPaper.category} · {otherPaper.date}
              </p>
              <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[#111318] group-hover:text-[#1e2f47]">
                {otherPaper.title}
              </h3>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
              aria-hidden="true"
            />
          </a>
        </section>
      </div>

      <PdfViewerModal
        open={viewerOpen}
        title={paper.title}
        subtitle={`${paper.author} · ${paper.date} · ${paper.statusNote}`}
        pdfUrl={paper.pdfUrl}
        downloadFilename={paper.downloadFilename}
        onClose={() => setViewerOpen(false)}
      />
    </div>
  );
};
