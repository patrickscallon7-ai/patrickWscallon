import React, { useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Dumbbell,
  FileText,
  Flame,
  LayoutGrid,
  Plus,
  Sparkles,
  Sun,
  Target,
  Wallet,
  BookOpen,
  Briefcase,
  Film,
  TrendingUp,
  Settings,
  GraduationCap,
} from 'lucide-react';

/**
 * Sanitized, clearly labeled illustrative UI mockup of Daybook's Today dashboard.
 * Uses 100% fictional demonstration data ("Jordan Ellis · Sample Workspace")
 * mirroring the visual architecture of the supplied Daybook screenshot.
 */
export const DaybookTodayMockup: React.FC = () => {
  const [checkedPriorities, setCheckedPriorities] = useState<boolean[]>([true, false, false]);
  const [workoutDone, setWorkoutDone] = useState(false);

  const togglePriority = (idx: number) => {
    setCheckedPriorities((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const completedCount = 2 + checkedPriorities.filter(Boolean).length + (workoutDone ? 1 : 0);
  const pct = Math.round((completedCount / 6) * 100);

  const navItems = [
    { label: 'Today', icon: LayoutGrid, active: true },
    { label: 'Assistant', icon: Sparkles },
    { label: 'Focus', icon: Target },
    { label: 'Calendar', icon: Calendar },
    { label: 'Life', icon: Briefcase },
    { label: 'Skincare', icon: Sun },
    { label: 'Fitness', icon: Dumbbell },
    { label: 'Content', icon: Film },
    { label: 'Progress', icon: TrendingUp },
    { label: 'Education', icon: GraduationCap },
    { label: 'Finance', icon: Wallet },
    { label: 'Reading', icon: BookOpen },
    { label: 'Settings', icon: Settings },
  ];

  const priorities = [
    'Finalize case study draft for seminar',
    'Review Q3 sample income statement',
    'Reply to mentor coffee-chat email',
  ];

  return (
    <div className="bg-[#f8f8f7] text-[#111318]">
      {/* Clean mockup window bar (explicitly labeled demo data) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111318]/10 bg-white px-4 py-2.5 text-[11px] font-mono text-[#525866]">
        <span>Daybook · Illustrative Today Dashboard (Demo Data Only)</span>
        <span className="text-[#1e2f47]">Interactive Preview</span>
      </div>

      <div className="grid min-h-[490px] grid-cols-1 md:grid-cols-[190px_1fr]">
        {/* Sidebar */}
        <aside className="hidden flex-col justify-between border-r border-[#111318]/8 bg-white p-3 md:flex">
          <div className="space-y-0.5">
            <p className="px-3 pt-1 pb-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#111318]">
              Daybook
            </p>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-[12.5px] ${
                    item.active
                      ? 'bg-[#111318] font-medium text-white'
                      : 'text-[#525866]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 border-t border-[#111318]/8 px-2 pt-3 text-[11px]">
            <p className="font-medium text-[#111318]">Jordan Ellis</p>
            <p className="text-[#525866]">Sample Workspace</p>
          </div>
        </aside>

        {/* Main dashboard content */}
        <div className="space-y-4 p-4 sm:p-6">
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-medium text-[#525866]">Today</p>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-[#525866] tabular-nums">
                9:40 AM CST
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#111318] px-3 py-1.5 text-[11.5px] font-medium text-white">
                <Plus className="h-3 w-3" aria-hidden="true" />
                Quick Add
              </span>
            </div>
          </div>

          {/* Greeting + Progress Ring */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#111318]/8 bg-white p-5">
            <div>
              <p className="font-mono text-[11px] text-[#525866]">
                Tuesday · Demo Day · CST
              </p>
              <h4 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                Good morning, Jordan.
              </h4>
              <p className="mt-1 text-[12.5px] text-[#525866]">
                {completedCount} of 6 core items completed today.
              </p>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14">
                <svg viewBox="0 0 44 44" className="h-14 w-14 -rotate-90" aria-hidden="true">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#ecebe6"
                    strokeWidth="4"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#111318"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${(pct / 100) * 113.1} 113.1`}
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[11.5px] font-medium tabular-nums">
                  {pct}%
                </span>
              </div>
              <div className="text-[12px]">
                <p className="font-medium text-[#111318]">Daily Progress</p>
                <p className="font-mono text-[11px] text-[#525866] tabular-nums">
                  {completedCount}/6 done
                </p>
                <p className="text-[11px] text-[#1e2f47] underline">Open Assistant</p>
              </div>
            </div>
          </div>

          {/* Daily Briefing card */}
          <div className="rounded-2xl border border-[#111318]/8 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[14px] font-semibold text-[#111318]">Daily Briefing</p>
                <p className="text-[12px] text-[#525866]">
                  Meetings today, upcoming fictional deadlines, and top three priorities.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11.5px]">
                <span className="rounded-lg bg-[#111318] px-3 py-1.5 font-medium text-white">
                  Play Briefing
                </span>
                <span className="rounded-lg border border-[#111318]/15 bg-white px-3 py-1.5 font-medium text-[#111318]">
                  Ask Assistant
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#111318]/8 pt-4 text-[12px] sm:grid-cols-3">
              <div>
                <p className="font-medium text-[#111318]">Meetings (1)</p>
                <p className="mt-1 text-[#525866]">Study group sync · 2:00 PM</p>
              </div>
              <div>
                <p className="font-medium text-[#111318]">Sample Deadlines (2)</p>
                <p className="mt-1 text-[#525866]">Case Competition Draft · 5d</p>
                <p className="text-[#525866]">Finance Seminar Quiz · 8d</p>
              </div>
              <div>
                <p className="font-medium text-[#111318]">
                  Priorities ({checkedPriorities.filter(Boolean).length}/3)
                </p>
                <p className="mt-1 text-[#525866]">Click items below to toggle.</p>
              </div>
            </div>
          </div>

          {/* Lower 2-column grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#111318]/8 bg-white p-4 lg:col-span-7">
              <p className="text-[13.5px] font-semibold text-[#111318]">Three Priorities</p>
              <div className="mt-3 space-y-2">
                {priorities.map((label, idx) => {
                  const done = checkedPriorities[idx];
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => togglePriority(idx)}
                      className="flex w-full items-center gap-2.5 rounded-xl border border-[#111318]/8 px-3 py-2 text-left text-[12.5px] transition-colors hover:bg-[#f6f5f1]"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          done
                            ? 'border-[#1e2f47] bg-[#1e2f47] text-white'
                            : 'border-[#111318]/25 bg-white'
                        }`}
                      >
                        {done && <Check className="h-3 w-3" aria-hidden="true" />}
                      </span>
                      <span className={done ? 'text-[#525866] line-through' : 'text-[#111318]'}>
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-[#111318]/8 bg-white p-4">
                <p className="text-[13.5px] font-semibold text-[#111318]">Today&apos;s Schedule</p>
                <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#525866]">
                  <Clock className="h-3.5 w-3.5 text-[#1e2f47]" aria-hidden="true" />
                  <span>2:00 PM — Study group sync (No conflicts)</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#111318]/8 bg-white p-4">
                <p className="text-[13.5px] font-semibold text-[#111318]">Workout</p>
                <p className="mt-1 text-[12px] text-[#525866]">
                  Sample Split · Mobility &amp; Upper Body · 4:30 PM
                </p>
                <button
                  type="button"
                  onClick={() => setWorkoutDone((prev) => !prev)}
                  className={`mt-3 rounded-lg border px-3 py-1.5 text-[11.5px] font-medium transition-colors ${
                    workoutDone
                      ? 'border-[#1e2f47] bg-[#1e2f47]/10 text-[#1e2f47]'
                      : 'border-[#111318]/15 bg-white text-[#111318] hover:bg-[#f6f5f1]'
                  }`}
                >
                  {workoutDone ? 'Completed' : 'Mark Complete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Illustrative mockup showing the Intelligent Personal Assistant's human-in-the-loop Planner approval workflow.
 */
export const DaybookAssistantApprovalMockup: React.FC = () => {
  const [status, setStatus] = useState<'pending' | 'approved' | 'declined'>('pending');

  return (
    <div className="bg-[#f8f8f7] text-[#111318]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111318]/10 bg-white px-4 py-2.5 font-mono text-[11px] text-[#525866]">
        <span>Intelligent Personal Assistant · User-Approved Planner Flow (Illustrative)</span>
        <span>Demo Data Only</span>
      </div>

      <div className="mx-auto max-w-2xl space-y-4 p-6">
        <div className="rounded-2xl border border-[#111318]/8 bg-white p-4 text-[13px] text-[#111318]">
          <p className="font-mono text-[11px] text-[#525866]">You</p>
          <p className="mt-1">
            I need to move my 4:00 PM reading block to tomorrow morning so I can prep for the
            sample study meeting.
          </p>
        </div>

        <div className="rounded-2xl border border-[#1e2f47]/25 bg-white p-5">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#1e2f47]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Intelligent Personal Assistant · Proposed Schedule Change</span>
          </div>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#111318]">
            I checked your demo calendar for conflicts. Would you like me to apply this change?
          </p>

          <div className="mt-3 rounded-xl bg-[#f6f5f1] p-3.5 font-mono text-[12px] text-[#525866]">
            <p className="text-[#111318]">Action: Move &quot;Reading Block — 45 min&quot;</p>
            <p className="mt-1">From: Tuesday, 4:00 PM CST → To: Wednesday, 8:30 AM CST</p>
            <p className="mt-1 text-[#1e2f47]">Conflict check: Open slot verified</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {status === 'pending' ? (
              <>
                <button
                  type="button"
                  onClick={() => setStatus('approved')}
                  className="rounded-full bg-[#111318] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#1e2f47]"
                >
                  Approve change
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('declined')}
                  className="rounded-full border border-[#111318]/15 bg-white px-4 py-2 text-[12.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                >
                  Keep original time
                </button>
              </>
            ) : (
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1e2f47]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {status === 'approved'
                    ? 'Demo change approved — nothing altered outside this preview.'
                    : 'Original time kept — assistant waited for your confirmation.'}
                </span>
                <button
                  type="button"
                  onClick={() => setStatus('pending')}
                  className="font-mono text-[11.5px] text-[#525866] underline hover:text-[#111318]"
                >
                  Reset demo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Illustrative preview of Math Compass formula cards & AI coach study checkpoint.
 */
export const MathCompassToolkitMockup: React.FC = () => {
  const [showSteps, setShowSteps] = useState(true);

  return (
    <div className="bg-[#f8fafc] text-[#111318]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111318]/10 bg-white px-4 py-2.5 font-mono text-[11px] text-[#525866]">
        <span>Math Compass · Toolkit &amp; Mastery Checkpoint Concept Preview</span>
        <span className="text-[#1d4ed8]">Illustrative UI Mockup</span>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-12">
        <div className="rounded-2xl border border-[#111318]/8 bg-white p-5 md:col-span-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.04em] text-[#1d4ed8] uppercase">
              Worked Example · Algebra I
            </span>
            <span className="font-mono text-[11px] text-[#525866]">No timer · No grade label</span>
          </div>
          <h4 className="mt-2 text-[19px] font-semibold tracking-[-0.02em]">
            Slope from two points: (2, 3) and (6, 11)
          </h4>
          <p className="mt-2 font-mono text-[13px] text-[#525866]">
            Formula: m = (y₂ − y₁) / (x₂ − x₁)
          </p>

          <button
            type="button"
            onClick={() => setShowSteps((s) => !s)}
            className="mt-4 rounded-lg border border-[#1d4ed8]/25 bg-[#eff6ff] px-3.5 py-1.5 text-[12px] font-medium text-[#1d4ed8]"
          >
            {showSteps ? 'Hide worked steps' : 'Show worked steps'}
          </button>

          {showSteps && (
            <ol className="mt-4 space-y-2 border-t border-[#111318]/8 pt-4 text-[13px] text-[#111318]/90">
              <li>1. Subtract the y-values: 11 − 3 = 8</li>
              <li>2. Subtract the x-values: 6 − 2 = 4</li>
              <li>3. Divide rise by run: 8 / 4 = 2</li>
            </ol>
          )}
        </div>

        <div className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-[#111318]/8 bg-white p-4">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#111318]">
              <Flame className="h-4 w-4 text-[#1e2f47]" aria-hidden="true" />
              <span>Toolkit Modules (Concept)</span>
            </div>
            <ul className="mt-2.5 space-y-1.5 text-[12.5px] text-[#525866]">
              <li>· 33 formula memorization cards</li>
              <li>· 13 interactive calculators</li>
              <li>· Visual fraction comparator &amp; number line</li>
              <li>· 6-category unit converter &amp; scratchpad</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#111318]/8 bg-white p-4">
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#111318]">
              <FileText className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              <span>AI Math Coach (Lesson Context)</span>
            </div>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#525866]">
              Supports text &amp; voice questions, simplified explanations, step-by-step hints, and
              read-aloud responses tied to the active lesson.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
