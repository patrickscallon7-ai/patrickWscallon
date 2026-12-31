import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CAREER_MILESTONES } from '../data/portfolioData';
import { wrapTimelineIndex } from '../utils/portfolioLogic';

/**
 * Generates a smooth, restrained upward progression curve connecting each milestone.
 * Represents professional growth and experience — not measured financial performance.
 */
function buildProgressionPath() {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < CAREER_MILESTONES.length - 1; i++) {
    const a = CAREER_MILESTONES[i];
    const b = CAREER_MILESTONES[i + 1];
    const steps = 18;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const eased = t * t * (3 - 2 * t);
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * eased;
      pts.push({ x, y });
    }
  }
  const last = CAREER_MILESTONES[CAREER_MILESTONES.length - 1];
  pts.push({ x: last.x, y: last.y });
  return pts;
}

export const CareerTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(CAREER_MILESTONES.length - 1);
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const total = CAREER_MILESTONES.length;
  const active = CAREER_MILESTONES[activeIndex];
  const baselineY = 304;

  const series = useMemo(() => buildProgressionPath(), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activePts = useMemo(() => {
    const cut = series.filter((p) => p.x <= active.x + 0.5);
    return cut.length > 0 ? cut : [series[0]];
  }, [series, active.x]);

  const activeLine = activePts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const fullLine = series.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const activeArea = [
    `M ${activePts[0].x.toFixed(1)} ${baselineY}`,
    ...activePts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
    `L ${activePts[activePts.length - 1].x.toFixed(1)} ${baselineY}`,
    'Z',
  ].join(' ');

  const selectNearestByClientX = (clientX: number) => {
    const el = svgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((clientX - rect.left) / rect.width) * 1160;
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < total; i++) {
      const dist = Math.abs(CAREER_MILESTONES[i].x - svgX);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    setActiveIndex(bestIdx);
  };

  const step = (delta: number) => {
    setActiveIndex((prev) => wrapTimelineIndex(prev, delta, total));
  };

  const handleNodeKeyDown = (e: React.KeyboardEvent<SVGGElement>, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveIndex(index);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(wrapTimelineIndex(index, 1, total));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(wrapTimelineIndex(index, -1, total));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(total - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="compounding-heading"
      className="reveal-item"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11.5px] tracking-[0.05em] text-[#1e2f47] uppercase">
            Career Trajectory · 2020 – Present
          </p>
          <h2
            id="compounding-heading"
            className="mt-2 text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.04] font-semibold tracking-[-0.032em] text-[#111318]"
          >
            Professional progression,{' '}
            <span className="font-editorial font-normal">since 2020.</span>
          </h2>
          <p className="mt-2 max-w-xl text-[13.5px] text-[#525866]">
            Conceptual milestone progression across ventures, service, training, and software — not
            measured financial performance. Every role is also readable in full below.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-[#111318]/12 bg-white px-4 py-1.5 font-mono text-[11.5px] sm:inline-flex">
            <span className="font-semibold text-[#111318]">{active.orgLabel}</span>
            <span className="text-[#525866]">{active.dateLabel}</span>
          </div>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous milestone"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111318]/12 bg-white/85 text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next milestone"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111318]/12 bg-white/85 text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Wide, polished interactive progression chart */}
      <div className="editorial-card mt-6 overflow-hidden rounded-[26px] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[11px] text-[#525866]">
          <span>Hover, click, or use arrow keys to explore milestones</span>
          <span className="tabular-nums">
            Milestone {activeIndex + 1} / {total}
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <svg
            ref={svgRef}
            viewBox="0 0 1160 365"
            className="h-auto w-full min-w-[740px] cursor-crosshair touch-pan-y select-none"
            role="img"
            aria-label="Interactive career progression timeline showing Chef King's Table, Informal Disability Support, TSU New Farmer Academy, Nashville Parks and Recreation, Project Destined, and Liberty University with software builds and AI credentials"
            onMouseMove={(e) => selectNearestByClientX(e.clientX)}
            onPointerMove={(e) => {
              if (e.pointerType !== 'mouse' || e.buttons === 0 || e.buttons === 1) {
                selectNearestByClientX(e.clientX);
              }
            }}
            onClick={(e) => selectNearestByClientX(e.clientX)}
          >
            <defs>
              <linearGradient id="navyCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(30, 47, 71, 0.16)" />
                <stop offset="100%" stopColor="rgba(30, 47, 71, 0.01)" />
              </linearGradient>
            </defs>

            {/* Restrained horizontal reference lines */}
            {[60, 121, 182, 243, 304].map((gy) => (
              <line
                key={gy}
                x1="46"
                x2="1114"
                y1={gy}
                y2={gy}
                stroke={gy === 304 ? 'rgba(17,19,24,0.16)' : 'rgba(17,19,24,0.06)'}
                strokeWidth="1"
              />
            ))}

            {/* Faint full progression preview */}
            <polyline
              points={fullLine}
              fill="none"
              stroke="rgba(17,19,24,0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />

            {/* Vertical crosshair */}
            <line
              x1={active.x}
              x2={active.x}
              y1={20}
              y2={baselineY}
              stroke="rgba(30,47,71,0.28)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Area shading up to selected milestone */}
            <path
              d={activeArea}
              fill="url(#navyCurveFill)"
              style={{ opacity: revealed ? 1 : 0, transition: 'opacity 600ms ease' }}
            />

            {/* Animated active progression curve */}
            <polyline
              points={activeLine}
              fill="none"
              stroke="#111318"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={revealed ? 0 : 100}
              style={{ transition: 'stroke-dashoffset 850ms cubic-bezier(0.16, 1, 0.3, 1)' }}
            />

            {/* Accessible interactive milestone nodes */}
            {CAREER_MILESTONES.map((m, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <g
                  key={m.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${m.orgLabel} (${m.dateLabel}): ${m.role}`}
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                  className="cursor-pointer focus:outline-none"
                  style={{
                    opacity: revealed ? 1 : 0,
                    transition: `opacity 450ms ease ${idx * 75}ms`,
                  }}
                >
                  <circle cx={m.x} cy={m.y} r="30" fill="transparent" />

                  {isActive && (
                    <>
                      <text
                        x={m.x}
                        y={Math.max(24, m.y - 24)}
                        textAnchor="middle"
                        fill="#1e2f47"
                        fontSize="11.5"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="600"
                        letterSpacing="0.04em"
                      >
                        {m.dateLabel.toUpperCase()}
                      </text>
                      <circle
                        cx={m.x}
                        cy={m.y}
                        r="16"
                        fill="rgba(30,47,71,0.16)"
                        stroke="rgba(30,47,71,0.36)"
                        strokeWidth="1"
                      />
                    </>
                  )}

                  <circle
                    cx={m.x}
                    cy={m.y}
                    r={isActive ? 7.5 : 5.5}
                    fill={isActive ? '#1e2f47' : isPast ? '#111318' : '#f6f5f1'}
                    stroke="#1e2f47"
                    strokeWidth="2.4"
                  />

                  <text
                    x={m.x}
                    y={328}
                    textAnchor="middle"
                    fill={isActive ? '#111318' : '#525866'}
                    fontSize="12"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight={isActive ? '600' : '500'}
                  >
                    {m.orgLabel}
                  </text>
                  <text
                    x={m.x}
                    y={346}
                    textAnchor="middle"
                    fill={isActive ? '#1e2f47' : '#525866'}
                    fontSize="10.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {m.dateLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile & keyboard friendly milestone buttons */}
        <div
          className="mt-4 grid grid-cols-2 gap-2 border-t border-[#111318]/8 pt-4 sm:grid-cols-3 lg:grid-cols-6"
          role="group"
          aria-label="Select career milestone"
        >
          {CAREER_MILESTONES.map((m, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={m.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col items-start rounded-xl px-3 py-2 text-left transition-colors ${
                  isActive
                    ? 'bg-[#111318] text-[#f6f5f1]'
                    : 'bg-[#efeee9] text-[#525866] hover:text-[#111318]'
                }`}
              >
                <span className="w-full truncate text-[12px] font-medium">{m.orgLabel}</span>
                <span className="mt-0.5 font-mono text-[10px] opacity-75">{m.dateLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active milestone detail panel */}
        <div
          aria-live="polite"
          className="mt-5 grid gap-6 rounded-2xl bg-[#f6f5f1] p-6 md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <p className="font-mono text-[11.5px] text-[#1e2f47] tabular-nums">
              {active.period} · {active.category}
            </p>
            <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
              {active.title}
            </h3>
            <p className="mt-0.5 text-[14px] font-medium text-[#111318]/80">{active.role}</p>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866]">
              {active.summary}
            </p>
          </div>
          <div className="md:col-span-7 md:border-l md:border-[#111318]/10 md:pl-6">
            <p className="font-mono text-[11px] tracking-[0.06em] text-[#525866] uppercase">
              Key Highlights
            </p>
            <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#111318]/90">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
