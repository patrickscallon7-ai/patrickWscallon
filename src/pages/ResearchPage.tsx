import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Download, Eye, Music, X } from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import {
  RESEARCH_INTERESTS_COUNT,
  RESEARCH_ITEMS,
  RESEARCH_TOPICS,
  RESEARCH_TYPES,
  WORKING_PAPERS,
  type ResearchItem,
} from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';
import { countByType, filterResearchItems } from '../utils/portfolioLogic';
import type { RoutePath } from '../utils/router';

interface ResearchPageProps {
  onNavigate: (path: RoutePath) => void;
}

export const ResearchPage: React.FC<ResearchPageProps> = ({ onNavigate }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [previewItem, setPreviewItem] = useState<ResearchItem | null>(null);
  const [activePdf, setActivePdf] = useState<{
    title: string;
    subtitle: string;
    pdfUrl: string;
    downloadFilename: string;
  } | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewItem]);

  const counts = countByType(RESEARCH_ITEMS);
  const filtered = filterResearchItems(RESEARCH_ITEMS, selectedTopic, selectedType);
  const featuredPapers = [WORKING_PAPERS.music, WORKING_PAPERS['ralph-lauren']];

  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const downloadTxt = (item: ResearchItem) => {
    const content = [
      item.title,
      `${item.type} · ${item.dateStatus}`,
      `Topics: ${item.topics.join(', ')}`,
      '',
      item.summary,
      '',
      '—',
      '',
      item.fullText,
      '',
      'Author: Patrick Scallon',
      'Contact: patrick.scallon7@gmail.com',
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header className="reveal-item max-w-3xl" data-scroll-speed="-0.025">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Research &amp; Publications
          </p>
          <h1 className="mt-3 text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.96] font-semibold tracking-[-0.038em] text-[#111318]">
            Exploring the questions{' '}
            <span className="font-editorial font-normal">that matter.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#525866]">
            An editorial journal of independent working papers, firsthand operating briefs,
            coursework exercises, and ongoing reading interests—transparently labeled and open to
            read in full.
          </p>
        </header>

        {/* Refined 4-Column Summary Bar (no Published Work 0 statistic) */}
        <section
          className="reveal-item mt-10 grid grid-cols-2 gap-6 rounded-[24px] border border-[#111318]/10 bg-[#efeee9] p-6 lg:grid-cols-4"
          data-scroll-scale="true"
        >
          {[
            { label: 'Research Papers', count: counts['Research Paper'] ?? 0, sub: 'Working papers (PDF)' },
            { label: 'Original Briefs', count: counts['Original Brief'] ?? 0, sub: 'Firsthand memos' },
            { label: 'Learning Exercises', count: counts['Learning Exercise'] ?? 0, sub: 'Training & study' },
            { label: 'Research Interests', count: RESEARCH_INTERESTS_COUNT, sub: 'Ongoing reading' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-mono text-[26px] font-medium text-[#111318] tabular-nums">
                {s.count}
              </p>
              <p className="text-[13.5px] font-semibold text-[#111318]">{s.label}</p>
              <p className="text-[12px] text-[#525866]">{s.sub}</p>
            </div>
          ))}
        </section>

        {/* Academic-Journal Featured Working Papers */}
        <section className="mt-14" aria-labelledby="featured-papers-heading">
          <div className="reveal-item flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.06em] text-[#1e2f47] uppercase">
                Featured Monograph Series
              </p>
              <h2
                id="featured-papers-heading"
                className="mt-1.5 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]"
              >
                Working <span className="font-editorial font-normal">papers.</span>
              </h2>
            </div>
            <p className="font-mono text-[11.5px] text-[#525866]">
              Independent research · Full PDF previews
            </p>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {featuredPapers.map((paper, idx) => {
              const isMusic = paper.key === 'music';
              return (
                <article
                  key={paper.key}
                  data-scroll-speed={idx === 0 ? '0.015' : '-0.015'}
                  className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7"
                >
                  <div>
                    {/* Academic Journal Cover Plate */}
                    <a
                      href={paper.route}
                      onClick={(e) => nav(e, paper.route)}
                      className={`group block rounded-[20px] border p-6 transition-transform duration-300 hover:-translate-y-0.5 ${
                        isMusic
                          ? 'border-[#111318]/15 bg-[#161c24] text-[#f6f5f1]'
                          : 'border-[#7c2d36]/20 bg-[#f9f6f0] text-[#111318]'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-[10px] tracking-[0.12em] uppercase ${
                          isMusic
                            ? 'border-white/15 text-[#f6f5f1]/72'
                            : 'border-[#111318]/12 text-[#7c2d36]'
                        }`}
                      >
                        <span>{paper.journalVolume ?? 'Working Paper'}</span>
                        <span>{paper.date}</span>
                      </div>
                      <p
                        className={`mt-5 font-mono text-[10.5px] tracking-[0.06em] uppercase ${
                          isMusic ? 'text-[#f6f5f1]/65' : 'text-[#1e2f47]'
                        }`}
                      >
                        {paper.journalTag ?? paper.category}
                      </p>
                      <h3 className="font-editorial mt-2 text-[clamp(1.65rem,2.6vw,2.05rem)] leading-[1.12] font-normal">
                        {paper.title}
                      </h3>
                      <div
                        className={`mt-6 flex items-center justify-between border-t pt-3 font-mono text-[10.5px] ${
                          isMusic
                            ? 'border-white/15 text-[#f6f5f1]/72'
                            : 'border-[#111318]/12 text-[#525866]'
                        }`}
                      >
                        <span>{paper.author}</span>
                        <span>{paper.pageCount} · PDF</span>
                      </div>
                    </a>

                    {/* Readable Abstract */}
                    <p className="mt-5 font-mono text-[10.5px] tracking-[0.08em] text-[#1e2f47] uppercase">
                      Abstract
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-[#525866]">
                      {paper.summary}
                    </p>

                    {paper.dateDiscrepancyNote && (
                      <p className="mt-4 rounded-xl border border-[#7c2d36]/20 bg-[#7c2d36]/[0.045] px-4 py-3 text-[12px] leading-relaxed text-[#7c2d36]">
                        {paper.dateDiscrepancyNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#111318]/8 pt-5">
                    <a
                      href={paper.route}
                      onClick={(e) => nav(e, paper.route)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-2 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                    >
                      Open Paper
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePdf({
                          title: paper.title,
                          subtitle: `${paper.author} · ${paper.date} · ${paper.pageCount}`,
                          pdfUrl: paper.pdfUrl,
                          downloadFilename: paper.downloadFilename,
                        })
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-2 text-[12.5px] font-medium text-[#111318] hover:border-[#1e2f47] hover:text-[#1e2f47]"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Preview PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerPdfDownload(paper.pdfUrl, paper.downloadFilename)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#efeee9] px-3.5 py-2 font-mono text-[11.5px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF
                    </button>
                    {paper.playlistWebUrl && (
                      <a
                        href={paper.playlistWebUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#1e2f47]/25 bg-[#1e2f47]/[0.05] px-3.5 py-2 text-[12px] font-medium text-[#1e2f47] transition-colors hover:bg-[#1e2f47] hover:text-white"
                      >
                        <Music className="h-3.5 w-3.5" aria-hidden="true" />
                        Spotify Playlist
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Dual Filter Bars */}
        <section className="reveal-item mt-16 space-y-5 border-t border-[#111318]/10 pt-12">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#525866] uppercase">
              Browse Full Archive · Filter by Topic
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
              {RESEARCH_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      active
                        ? 'bg-[#111318] text-[#f6f5f1]'
                        : 'border border-[#111318]/12 bg-white/80 text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#525866] uppercase">
              Filter by Type
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Filter by work type">
              {RESEARCH_TYPES.filter((t) => t !== 'Published Work').map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      active
                        ? 'bg-[#1e2f47] text-white'
                        : 'border border-[#111318]/12 bg-white/80 text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filtered Editorial Rows */}
        <section className="mt-8 divide-y divide-[#111318]/10 border-y border-[#111318]/10">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[16px] font-medium text-[#111318]">
                No entries match this filter combination.
              </p>
              <p className="mt-1 text-[14px] text-[#525866]">
                Try resetting the topic or type filter above.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic('All');
                  setSelectedType('All');
                }}
                className="mt-4 rounded-full bg-[#111318] px-5 py-2 text-[13px] font-medium text-[#f6f5f1]"
              >
                Show all entries
              </button>
            </div>
          ) : (
            filtered.map((item) => (
              <article
                key={item.id}
                className="grid gap-5 py-7 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-[11.5px] font-medium text-[#1e2f47]">
                    {item.type}
                  </p>
                  <p className="mt-1 font-mono text-[11.5px] text-[#525866]">
                    {item.dateStatus}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[#525866]">
                    {item.topics.join(' · ')}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#525866]">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 lg:col-span-4 lg:justify-end">
                  {item.pdfUrl && item.dedicatedPageRoute ? (
                    <>
                      <a
                        href={item.dedicatedPageRoute}
                        onClick={(e) => nav(e, item.dedicatedPageRoute!)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-1.5 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                      >
                        Open paper
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePdf({
                            title: item.title,
                            subtitle: `${item.author ?? 'Patrick Scallon'} · ${item.dateStatus}`,
                            pdfUrl: item.pdfUrl!,
                            downloadFilename: item.downloadFilename ?? `${item.id}.pdf`,
                          })
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#111318] hover:border-[#1e2f47] hover:text-[#1e2f47]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        Read Full Paper
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerPdfDownload(
                            item.pdfUrl!,
                            item.downloadFilename ?? `${item.id}.pdf`
                          )
                        }
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#efeee9] px-3.5 py-1.5 font-mono text-[11.5px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download PDF
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111318] hover:border-[#1e2f47] hover:text-[#1e2f47]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Read preview
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadTxt(item)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#efeee9] px-4 py-1.5 font-mono text-[12px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        .txt
                      </button>
                    </>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </div>

      {/* Text Brief Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-preview-title"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-[#111318]/12 bg-[#f6f5f1] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#111318]/10 pb-4">
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">
                  {previewItem.type} · {previewItem.dateStatus}
                </p>
                <h2
                  id="research-preview-title"
                  className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-[#111318]"
                >
                  {previewItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close research preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111318]/15 bg-white text-[#111318]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 whitespace-pre-line text-[15px] leading-[1.7] text-[#111318]/90">
              {previewItem.fullText}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#111318]/10 pt-5">
              <span className="font-mono text-[11.5px] text-[#525866]">
                {previewItem.topics.join(' · ')}
              </span>
              <button
                type="button"
                onClick={() => downloadTxt(previewItem)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111318] px-5 py-2 text-[13px] font-medium text-[#f6f5f1] hover:bg-[#1e2f47]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download .txt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Embedded Working Paper PDF Viewer */}
      <PdfViewerModal
        open={Boolean(activePdf)}
        title={activePdf?.title ?? ''}
        subtitle={activePdf?.subtitle}
        pdfUrl={activePdf?.pdfUrl ?? ''}
        downloadFilename={activePdf?.downloadFilename ?? 'working-paper.pdf'}
        onClose={() => setActivePdf(null)}
      />
    </div>
  );
};
