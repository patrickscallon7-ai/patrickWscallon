import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, Eye, FileText } from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import { PortfolioModal } from '../components/PortfolioModal';
import { ResumeModal } from '../components/ResumeModal';
import { CERTIFICATIONS, PROFILE, RESEARCH_ITEMS } from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';
import type { RoutePath } from '../utils/router';

interface LibraryPageProps {
  onNavigate: (path: RoutePath) => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onNavigate }) => {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [portfolioModalOpen, setPortfolioModalOpen] = useState(false);
  const [activePdf, setActivePdf] = useState<{
    title: string;
    subtitle: string;
    pdfUrl: string;
    downloadFilename: string;
  } | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<{
    doc: 'resume' | 'portfolio';
    ok: boolean;
  } | null>(null);

  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleDownload = async (doc: 'resume' | 'portfolio') => {
    const url = doc === 'resume' ? PROFILE.resumePdfUrl : PROFILE.portfolioPdfUrl;
    const filename =
      doc === 'resume' ? 'Patrick-Scallon-Resume.pdf' : 'Patrick-Scallon-Portfolio.pdf';
    const ok = await triggerPdfDownload(url, filename);
    setDownloadNotice({ doc, ok });
    window.setTimeout(() => {
      setDownloadNotice((curr) => (curr?.doc === doc ? null : curr));
    }, 5000);
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header className="reveal-item max-w-3xl" data-scroll-speed="-0.025">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Document Library
          </p>
          <h1 className="mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] font-semibold tracking-[-0.038em] text-[#111318]">
            Verified PDFs &amp; <span className="font-editorial font-normal">written archive.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#525866]">
            Preview, print, or download embedded-font PDF documents generated from canonical
            portfolio records—alongside eight verified AI credential PDFs and two original
            working papers.
          </p>
        </header>

        {/* Two prominent side-by-side PDF cards */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="reveal-item editorial-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div>
              <p className="font-mono text-[11.5px] text-[#1e2f47]">
                Embedded-Font PDF · 1 Page · Print-Ready
              </p>
              <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
                Résumé PDF
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#525866]">
                Concise single-page résumé covering Chef King&apos;s Table, Nashville Parks &amp;
                Recreation, Math Compass, Daybook, Liberty University, TSU New Farmer Academy,
                Project Destined Level I, Google AI certificates, and Claude Academy AI Fluency.
              </p>
              <p className="mt-3 font-mono text-[12px] text-[#525866]">
                Patrick-Scallon-Resume.pdf
              </p>
            </div>

            <div className="mt-7 border-t border-[#111318]/8 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Preview &amp; Print PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('resume')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </button>
              </div>
              {downloadNotice?.doc === 'resume' && (
                <p className="mt-2.5 font-mono text-[11.5px] text-[#1e2f47]">
                  {downloadNotice.ok
                    ? 'Download started. If your browser blocks downloads inside preview mode, use Preview & Print PDF.'
                    : 'Direct download unavailable in this preview frame. Open Preview & Print PDF to save.'}
                </p>
              )}
            </div>
          </article>

          <article className="reveal-item editorial-card flex flex-col justify-between rounded-[28px] p-7 sm:p-8">
            <div>
              <p className="font-mono text-[11.5px] text-[#1e2f47]">
                Embedded-Font PDF · 3 Pages · Full Dossier
              </p>
              <h2 className="mt-2.5 text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
                Full Portfolio PDF
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#525866]">
                Comprehensive three-page dossier combining executive summary, operating stages,
                Project Destined Level I details, Math Compass and Daybook case studies, working
                papers classification, favorite books, and interests.
              </p>
              <p className="mt-3 font-mono text-[12px] text-[#525866]">
                Patrick-Scallon-Portfolio.pdf
              </p>
            </div>

            <div className="mt-7 border-t border-[#111318]/8 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setPortfolioModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#111318] px-5 py-2.5 text-[13.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Preview &amp; Print PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload('portfolio')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download PDF
                </button>
              </div>
              {downloadNotice?.doc === 'portfolio' && (
                <p className="mt-2.5 font-mono text-[11.5px] text-[#1e2f47]">
                  {downloadNotice.ok
                    ? 'Download started. If your browser blocks downloads inside preview mode, use Preview & Print PDF.'
                    : 'Direct download unavailable in this preview frame. Open Preview & Print PDF to save.'}
                </p>
              )}
            </div>
          </article>
        </section>

        {/* Linked Archive */}
        <section className="reveal-item mt-16">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Linked Archive
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#111318]">
            Certificates, working papers &amp;{' '}
            <span className="font-editorial font-normal">original résumé.</span>
          </h2>

          <div className="mt-6 divide-y divide-[#111318]/10 border-y border-[#111318]/10">
            <div className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center sm:px-3">
              <div>
                <p className="font-mono text-[11px] text-[#1e2f47]">Supplied Original PDF</p>
                <p className="mt-0.5 text-[16px] font-semibold text-[#111318]">
                  Patrick Scallon — Original Supplied Résumé
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActivePdf({
                      title: 'Original Supplied Résumé',
                      subtitle: 'Patrick Scallon · Original Attachment',
                      pdfUrl: PROFILE.originalResumePdfUrl,
                      downloadFilename: 'Patrick-Scallon-Original-Resume.pdf',
                    })
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-1 text-[12px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview
                </button>
                <a
                  href={PROFILE.originalResumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2 font-mono text-[12px] text-[#525866] hover:text-[#111318]"
                >
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center sm:px-3"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#1e2f47]">
                    Verified Certificate PDF · {cert.date}
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[#111318]">
                    {cert.title}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActivePdf({
                        title: cert.title,
                        subtitle: cert.subtitle,
                        pdfUrl: cert.pdfUrl,
                        downloadFilename: cert.downloadFilename,
                      })
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-1 text-[12px] font-medium text-[#111318] hover:bg-[#efeee9]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerPdfDownload(cert.pdfUrl, cert.downloadFilename)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#efeee9] px-3.5 py-1 font-mono text-[11.5px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF
                  </button>
                </div>
              </div>
            ))}

            {RESEARCH_ITEMS.map((item) =>
              item.pdfUrl && item.dedicatedPageRoute ? (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center sm:px-3"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#7c2d36]">
                      {item.type} · {item.dateStatus}
                    </p>
                    <p className="mt-0.5 text-[16px] font-semibold text-[#111318]">
                      {item.title}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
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
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-1 text-[12px] font-medium text-[#111318] hover:bg-[#efeee9]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Read
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        triggerPdfDownload(
                          item.pdfUrl!,
                          item.downloadFilename ?? `${item.id}.pdf`
                        )
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#efeee9] px-3.5 py-1 font-mono text-[11.5px] text-[#111318] hover:bg-[#111318] hover:text-[#f6f5f1]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      PDF
                    </button>
                    <a
                      href={item.dedicatedPageRoute}
                      onClick={(e) => nav(e, item.dedicatedPageRoute!)}
                      className="inline-flex items-center gap-1 px-2 font-mono text-[11.5px] text-[#1e2f47] hover:underline"
                    >
                      Page
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ) : (
                <a
                  key={item.id}
                  href="/research"
                  onClick={(e) => nav(e, '/research')}
                  className="group flex flex-col justify-between gap-2 py-5 transition-colors hover:bg-white/50 sm:flex-row sm:items-center sm:px-3"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#525866]">
                      {item.type} · {item.dateStatus}
                    </p>
                    <p className="mt-0.5 text-[16px] font-medium text-[#111318] group-hover:text-[#1e2f47]">
                      {item.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[12px] text-[#525866] group-hover:text-[#1e2f47]">
                    View in Research
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              )
            )}
          </div>
        </section>
      </div>

      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <PortfolioModal open={portfolioModalOpen} onClose={() => setPortfolioModalOpen(false)} />
      <PdfViewerModal
        open={Boolean(activePdf)}
        title={activePdf?.title ?? ''}
        subtitle={activePdf?.subtitle}
        pdfUrl={activePdf?.pdfUrl ?? ''}
        downloadFilename={activePdf?.downloadFilename ?? 'document.pdf'}
        onClose={() => setActivePdf(null)}
      />
    </div>
  );
};
