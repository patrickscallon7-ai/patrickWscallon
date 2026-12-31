import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { wrapTimelineIndex } from '../utils/portfolioLogic';

export interface GallerySlide {
  id: string;
  tabLabel: string;
  badgeText: string;
  caption: string;
  type: 'image' | 'custom';
  src?: string;
  alt?: string;
  render?: () => React.ReactNode;
}

interface ProjectMockupGalleryProps {
  slides: GallerySlide[];
  projectName: string;
}

export const ProjectMockupGallery: React.FC<ProjectMockupGalleryProps> = ({
  slides,
  projectName,
}) => {
  const [index, setIndex] = useState(0);
  const current = slides[index];

  const move = (delta: number) => {
    setIndex((prev) => wrapTimelineIndex(prev, delta, slides.length));
  };

  return (
    <div className="editorial-card overflow-hidden rounded-[28px] p-4 sm:p-6">
      {/* Top tab controls + prev/next */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111318]/8 pb-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label={`${projectName} preview slides`}
        >
          {slides.map((slide, i) => {
            const active = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(i)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#111318] text-[#f6f5f1]'
                    : 'bg-[#efeee9] text-[#525866] hover:text-[#111318]'
                }`}
              >
                {slide.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={`Previous ${projectName} slide`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111318]/12 bg-white text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-[12px] text-[#525866] tabular-nums">
            {index + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={`Next ${projectName} slide`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111318]/12 bg-white text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#111318]/10 bg-white">
        {current.type === 'image' && current.src ? (
          <img
            src={current.src}
            alt={current.alt ?? current.caption}
            referrerPolicy="no-referrer"
            className="block h-auto w-full object-cover object-top"
          />
        ) : (
          current.render?.()
        )}
      </div>

      {/* Unboxed editorial caption below */}
      <div className="mt-4 flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="text-[13.5px] leading-relaxed text-[#525866]">{current.caption}</p>
        <span className="shrink-0 font-mono text-[11px] text-[#1e2f47]">
          {current.badgeText}
        </span>
      </div>
    </div>
  );
};
