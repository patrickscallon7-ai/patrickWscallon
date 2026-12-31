import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, X } from 'lucide-react';
import { triggerPdfDownload } from '../utils/downloadPdf';

interface PdfViewerModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  pdfUrl: string;
  downloadFilename: string;
  onClose: () => void;
}

const makePages = (folder: string, count: number): string[] =>
  Array.from({ length: count }, (_, idx) => `/assets/doc-pages/${folder}/page-${idx + 1}.jpg`);

/**
 * High-resolution rendered page previews ensure certificates and working papers
 * display reliably inside every browser and sandboxed iframe without triggering
 * blank views or unexpected PDF auto-downloads.
 */
const DOC_PREVIEW_PAGES: Record<string, string[]> = {
  '/assets/aistudio/Coursera_FOT9CGF0VTC9_118a1e0b.pdf': makePages(
    'google-ai-professional',
    1
  ),
  '/assets/aistudio/Coursera_3AWD44P0QX96_b27a7b6d.pdf': makePages(
    'google-ai-essentials',
    1
  ),
  '/assets/aistudio/claude-academy-badge-ai-fluency-framework-foundations_9e34a9ee.pdf':
    makePages('claude-academy-ai-fluency', 1),
  '/assets/aistudio/claude-academy-badge-ai-fluency-framework-foundations__2__9e34a9ee.pdf':
    makePages('claude-academy-ai-fluency', 1),
  '/assets/aistudio/claude-academy-badge-claude-101__2__5b76b830.pdf':
    makePages('claude-101', 1),
  '/assets/aistudio/claude-academy-badge-claude-code-101__2__4429b8c1.pdf':
    makePages('claude-code-101', 1),
  '/assets/aistudio/claude-academy-badge-building-effective-human-agent-teams__2__0579b61a.pdf':
    makePages('claude-human-agent-teams', 1),
  '/assets/aistudio/claude-academy-badge-introduction-to-claude-cowork__1__13e5b11f.pdf':
    makePages('claude-cowork', 1),
  '/assets/aistudio/claude-academy-badge-introduction-to-claude-tag__1__30f89bae.pdf':
    makePages('claude-tag', 1),
  '/assets/aistudio/Patrick-Scallon-Resume_22ab19de.pdf': makePages(
    'original-resume',
    1
  ),
  '/assets/aistudio/No_Music_Is_Inferior_Taste__Difference__and_Belonging_in_Music__3___1__9dba99f6.pdf':
    makePages('music-paper-v2', 7),
  '/assets/aistudio/No_Music_Is_Inferior_Taste__Difference__and_Belonging_in_Music_98efdec5.pdf':
    makePages('music-paper', 7),
  '/assets/aistudio/History_of_Ralph_Lauren__Herm_s_and_Louis_Vuitton_799b3b12.pdf':
    makePages('ralph-lauren-paper', 7),
};

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  open,
  title,
  subtitle,
  pdfUrl,
  downloadFilename,
  onClose,
}) => {
  const [downloadState, setDownloadState] = useState<'idle' | 'done' | 'error'>('idle');

  useEffect(() => {
    if (!open) return;
    setDownloadState('idle');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const previewPages = DOC_PREVIEW_PAGES[pdfUrl];

  const handleDownload = async () => {
    const ok = await triggerPdfDownload(pdfUrl, downloadFilename);
    setDownloadState(ok ? 'done' : 'error');
    if (ok) {
      window.setTimeout(() => setDownloadState('idle'), 2600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111318]/55 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-[#111318]/15 bg-[#f6f5f1] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111318]/10 bg-white px-5 py-3.5 sm:flex-nowrap sm:px-6">
          <div className="min-w-0 flex-1">
            <h2
              id="pdf-viewer-title"
              className="truncate text-[16px] font-semibold tracking-[-0.015em] text-[#111318]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="truncate font-mono text-[11px] text-[#525866]">
                {subtitle}
                {previewPages && previewPages.length > 1
                  ? ` · ${previewPages.length} pages`
                  : ''}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-1.5 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
            >
              {downloadState === 'done' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {downloadState === 'done' ? 'Downloaded' : 'Download PDF'}
            </button>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111318] transition-colors hover:bg-[#efeee9]"
            >
              Open PDF
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111318]/15 bg-white text-[#111318] hover:bg-[#efeee9]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {downloadState === 'error' && (
          <p className="border-b border-[#111318]/10 bg-[#efeee9] px-5 py-2 text-[12px] text-[#7c2d36]">
            Direct download was blocked by the preview frame. Use &ldquo;Open PDF&rdquo; to save
            the file directly.
          </p>
        )}

        <div className="flex-1 overflow-y-auto bg-[#e9e8e2] p-4 sm:p-6">
          {previewPages ? (
            <div className="mx-auto flex max-w-3xl flex-col gap-5">
              {previewPages.map((src, idx) => (
                <figure
                  key={src}
                  className="overflow-hidden rounded-xl border border-[#111318]/10 bg-white shadow-sm"
                >
                  <img
                    src={src}
                    alt={`${title} — page ${idx + 1} of ${previewPages.length}`}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className="block h-auto w-full"
                  />
                  {previewPages.length > 1 && (
                    <figcaption className="border-t border-[#111318]/8 bg-[#faf9f6] px-4 py-1.5 text-right font-mono text-[10.5px] text-[#525866]">
                      Page {idx + 1} of {previewPages.length}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <iframe
              src={pdfUrl}
              title={title}
              className="h-full min-h-[70vh] w-full rounded-xl border border-[#111318]/10 bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
};
