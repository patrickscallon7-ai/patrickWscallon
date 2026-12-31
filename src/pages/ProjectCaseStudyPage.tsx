import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ProjectMockupGallery, type GallerySlide } from '../components/ProjectMockupGallery';
import {
  DaybookAssistantApprovalMockup,
  DaybookTodayMockup,
  MathCompassToolkitMockup,
} from '../components/ProductMockups';
import {
  DAYBOOK_MODULES,
  MATH_COMPASS_TRACKS,
  PROJECTS,
} from '../data/portfolioData';
import type { RoutePath } from '../utils/router';

interface ProjectCaseStudyPageProps {
  projectKey: 'math-compass' | 'daybook';
  onNavigate: (path: RoutePath) => void;
}

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({
  projectKey,
  onNavigate,
}) => {
  const isMath = projectKey === 'math-compass';
  const nav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  const mathSlides: GallerySlide[] = [
    {
      id: 'mc-studio',
      tabLabel: 'Studio Home',
      badgeText: 'Supplied App Screenshot',
      caption:
        'Latest Math Compass Studio dashboard showing the study calendar, checklist, 50-lesson course progress ring, 33 formula flashcards, Ask Coach waveform, and 10 course tracks.',
      type: 'image',
      src: '/assets/math-compass-live.png',
      alt: 'Math Compass Studio dashboard with cobalt blue accents, compass motif, study calendar, and 10 mathematics tracks',
    },
    {
      id: 'mc-lessons',
      tabLabel: 'Lesson Map',
      badgeText: 'Curriculum Overview',
      caption:
        'Overview of the 10 mathematics areas linking prerequisite concepts across arithmetic, algebra, geometry, calculus, and discrete math.',
      type: 'image',
      src: '/assets/math-compass-lessons.png',
      alt: 'Math Compass lesson map displaying 10 math areas and linked lessons',
    },
    {
      id: 'mc-toolkit',
      tabLabel: 'Toolkit & Coach',
      badgeText: 'Illustrative UI Mockup',
      caption:
        'Interactive concept preview illustrating worked examples, the 33-formula toolkit (including 13 calculators), and context-aware AI Math Coach guidance without timers or grade labels.',
      type: 'custom',
      render: () => <MathCompassToolkitMockup />,
    },
  ];

  const daybookSlides: GallerySlide[] = [
    {
      id: 'db-live',
      tabLabel: 'Today Dashboard',
      badgeText: 'Supplied App Screenshot',
      caption:
        'Latest Daybook workspace screenshot showing the Daily Briefing, 50% progress ring, Top 3 Priorities, Schedule, Workout planner, Skincare routine, and sidebar navigation across all life modules.',
      type: 'image',
      src: '/assets/daybook-live.png',
      alt: 'Daybook Today dashboard with daily briefing, progress ring, priorities, calendar schedule, workout planner, and skincare routine',
    },
    {
      id: 'db-today',
      tabLabel: 'Interactive Preview',
      badgeText: 'Illustrative Mockup · Demo Data',
      caption:
        'Sanitized Today dashboard modeled on Daybook’s layout—replacing private records with fictional demonstration data ("Jordan Ellis · Sample Workspace").',
      type: 'custom',
      render: () => <DaybookTodayMockup />,
    },
    {
      id: 'db-assistant',
      tabLabel: 'AI Planner Flow',
      badgeText: 'Illustrative Mockup · Demo Data',
      caption:
        'Interactive human-in-the-loop approval preview showing how the Intelligent Personal Assistant proposes schedule changes and waits for explicit confirmation before modifying calendar items.',
      type: 'custom',
      render: () => <DaybookAssistantApprovalMockup />,
    },
  ];

  if (isMath) {
    return (
      <div className="pt-28 pb-24 lg:pt-36">
        <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
          <a
            href="/projects"
            onClick={(e) => nav(e, '/projects')}
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#525866] hover:text-[#111318]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Projects
          </a>

          <header className="reveal-item mt-6 max-w-4xl" data-scroll-speed="-0.025">
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
              {PROJECTS.mathCompass.category}
            </p>
            <h1 className="mt-3 text-[clamp(3rem,6.6vw,5.4rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#111318]">
              Math <span className="font-editorial font-normal">Compass</span>
            </h1>
            <p className="font-editorial mt-4 text-[clamp(1.4rem,2.6vw,2rem)] leading-snug text-[#111318]/85">
              &ldquo;{PROJECTS.mathCompass.guidingQuestion}&rdquo;
            </p>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#525866]">
              Creator: Patrick Scallon · Clean white, dark ink, cobalt blue, and teal visual
              identity with an animated compass motif. Zero fabricated user counts, testimonials,
              or test outcomes are claimed.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROJECTS.mathCompass.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-[14px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
              >
                Explore Math Compass
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2.5 font-mono text-[11.5px] text-[#525866]">
              Current application: {PROJECTS.mathCompass.liveUrl}
            </p>
          </header>

          {/* Interactive Screenshot & Mockup Gallery */}
          <div className="reveal-item mt-12" data-scroll-scale="true">
            <ProjectMockupGallery slides={mathSlides} projectName="Math Compass" />
          </div>

          {/* Prominent Dedicated Story Section */}
          <section
            aria-labelledby="story-math-compass"
            className="reveal-item editorial-card mt-12 rounded-[28px] p-7 sm:p-10"
          >
            <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
              Project Origin
            </p>
            <h2
              id="story-math-compass"
              className="mt-2 text-[clamp(1.85rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              The Story Behind <span className="font-editorial font-normal">Math Compass</span>
            </h2>
            <div className="mt-5 max-w-3xl space-y-4 text-[16.5px] leading-[1.72] text-[#111318]/90">
              {PROJECTS.mathCompass.storyParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* 3-card Problem / Motivation / Solution */}
          <section className="reveal-item mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                label: 'Problem',
                title: 'Silent prerequisite gaps',
                body: 'Because mathematics is strictly cumulative, missing even one foundational topic creates friction across algebra, trigonometry, and calculus—often leaving students feeling permanently behind.',
              },
              {
                label: 'Motivation',
                title: 'Moving frequently as a Gold Star child',
                body: 'Math Compass originated from my own experience moving frequently and encountering gaps in mathematics education. I wanted a calm space where learners could spot missed concepts without embarrassment or rushed timers.',
              },
              {
                label: 'Solution',
                title: 'Self-paced diagnostic & studio',
                body: 'An adaptive, skip-friendly starting checkup routes learners into 10 structured tracks (50 lessons), reinforced by worked steps, formula tools, printable practice, and context-aware AI coaching.',
              },
            ].map((card) => (
              <div key={card.label} className="editorial-card rounded-[24px] p-6">
                <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
                  {card.label}
                </p>
                <h2 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#111318]">
                  {card.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866]">
                  {card.body}
                </p>
              </div>
            ))}
          </section>

          {/* Transparent Scope Verification */}
          <section className="reveal-item mt-12 rounded-[28px] border border-[#111318]/10 bg-[#efeee9] p-7 sm:p-9">
            <div className="flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.05em] text-[#1e2f47] uppercase">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Application Scope &amp; Integrity Note</span>
            </div>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-[19px] font-semibold text-[#111318]">
                  Current learning studio capabilities
                </h2>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#525866]">
                  <li>· Adaptive diagnostic checkup with no timers or grade labels</li>
                  <li>· 10 mathematics tracks covering 50 lessons (5 lessons per track)</li>
                  <li>· Worked examples, unit mastery assessments &amp; mistakes review queue</li>
                  <li>· 33 formulas (13 interactive calculators), printable worksheets &amp; certificates</li>
                </ul>
              </div>
              <div className="md:border-l md:border-[#111318]/10 md:pl-8">
                <h2 className="text-[19px] font-semibold text-[#111318]">
                  Honest reporting commitment
                </h2>
                <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#525866]">
                  <li>· Context-aware AI Math Coach supporting text, voice input &amp; read-aloud</li>
                  <li>· Mobile-friendly installable web app shell &amp; optional sync</li>
                  <li>· Documentation reports 24 math utility tests</li>
                  <li>· Zero invented user counts, testimonials, or educational outcomes claimed</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 10 Mathematics Tracks */}
          <section className="reveal-item mt-16">
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#111318]">
              Curriculum: 10 tracks, <span className="font-editorial font-normal">50 lessons.</span>
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {MATH_COMPASS_TRACKS.map((track) => (
                <div key={track.num} className="editorial-card rounded-2xl p-4">
                  <span className="font-mono text-[11px] text-[#1e2f47] tabular-nums">
                    Track {track.num}
                  </span>
                  <h3 className="mt-1.5 text-[14.5px] font-semibold leading-snug text-[#111318]">
                    {track.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-[#525866]">{track.lessons}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Feature Highlights */}
          <section className="reveal-item mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Personalized starting point',
                body: 'Adaptive diagnostic assessment identifies strengths, missed concepts, and recommended starting points. Optional onboarding adapts to educational level.',
              },
              {
                title: 'Learning experience',
                body: 'Written explanations, custom visual diagrams, dynamically generated worked examples, step-by-step solutions, lesson tests, and unit mastery assessments.',
              },
              {
                title: 'Practice & review',
                body: 'Daily warm-ups, timed practice sprints, 12×12 multiplication trainer, mistakes review queue, printable worksheets, and completion certificates.',
              },
              {
                title: 'Progress tracking',
                body: 'Lesson mastery, streaks, study calendar, practice goals, bookmarks, individual skill notes, and backup/export functionality.',
              },
              {
                title: 'Mathematics toolkit',
                body: '33 formulas including 13 interactive calculators, memorization cards, visual fraction comparator, number-line explorer, 6-category unit converter, scratchpad, focus timer, and quick search.',
              },
              {
                title: 'AI Math Coach',
                body: 'Context-aware educational assistance tied to the current lesson and learner level—conversational explanations, simplified steps, real-world examples, voice input, and read-aloud responses.',
              },
            ].map((feat) => (
              <div key={feat.title} className="rounded-2xl border border-[#111318]/10 bg-white/60 p-6">
                <h3 className="text-[16px] font-semibold text-[#111318]">{feat.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#525866]">{feat.body}</p>
              </div>
            ))}
          </section>

          {/* Architecture & Design Decisions */}
          <section className="reveal-item mt-16 grid gap-8 border-t border-[#111318]/10 pt-12 md:grid-cols-2">
            <div>
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                Technical architecture
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
                React, TypeScript, Vite, Tailwind CSS, Motion animations, Firebase Auth and
                Firestore for optional cross-device sync, server-side Gemini integration for the AI
                Math Coach, Express development server, and Vercel hosting. The project is designed
                as a mobile-friendly installable web app with an offline-friendly shell. Project
                documentation reports 24 math utility tests.
              </p>
            </div>
            <div>
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
                Design decisions
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
                Chose a clean white background, dark ink, cobalt blue, and secondary teal paired
                with readable type and an animated compass motif to keep math feeling calm and
                approachable rather than cluttered. Eliminating grade labels and timers on the
                initial diagnostic reduces anxiety for students returning to older prerequisites.
              </p>
            </div>
          </section>

          {/* Lessons Learned & Potential Impact */}
          <section className="reveal-item mt-10 grid gap-8 border-t border-[#111318]/10 pt-10 md:grid-cols-2">
            <div>
              <h2 className="text-[20px] font-semibold text-[#111318]">Lessons learned</h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866]">
                Scoping an educational product requires balancing breadth (50 lessons across 10
                tracks) with emotional clarity—if the first screen feels overwhelming, learners
                leave before completing the diagnostic.
              </p>
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#111318]">What it demonstrates</h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866]">
                Product development, problem-solving, educational accessibility, AI-assisted
                software development, user experience design, and practical application of
                technology grounded in lived experience.
              </p>
            </div>
          </section>

          {/* Next Case Study Cross-Link */}
          <div className="mt-16 border-t border-[#111318]/10 pt-10">
            <a
              href="/projects/daybook"
              onClick={(e) => nav(e, '/projects/daybook')}
              className="group flex flex-col justify-between gap-4 rounded-[26px] border border-[#111318]/10 bg-[#efeee9] p-7 transition-colors hover:border-[#1e2f47]/40 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-[11.5px] text-[#1e2f47]">Next Case Study</p>
                <p className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#111318]">
                  Day<span className="font-editorial font-normal">book</span>
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // DAYBOOK CASE STUDY
  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <a
          href="/projects"
          onClick={(e) => nav(e, '/projects')}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#525866] hover:text-[#111318]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Projects
        </a>

        <header className="reveal-item mt-6 max-w-4xl" data-scroll-speed="-0.025">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            {PROJECTS.daybook.category}
          </p>
          <h1 className="mt-3 text-[clamp(3rem,6.6vw,5.4rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#111318]">
            Day<span className="font-editorial font-normal">book</span>
          </h1>
          <p className="mt-2 text-[17px] font-medium text-[#111318]/90">
            {PROJECTS.daybook.tagline}
          </p>
          <p className="mt-1.5 font-mono text-[12px] text-[#525866]">
            Official Application Name: Daybook · Creator: Patrick Scallon
          </p>
          <p className="font-editorial mt-4 text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug text-[#111318]/85">
            &ldquo;{PROJECTS.daybook.guidingQuestion}&rdquo;
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={PROJECTS.daybook.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#111318] px-6 py-3 text-[14px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
            >
              Explore Daybook
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2.5 font-mono text-[11.5px] text-[#525866]">
            Current website: {PROJECTS.daybook.liveUrl}
          </p>
        </header>

        {/* Interactive Mockup Gallery */}
        <div className="reveal-item mt-12" data-scroll-scale="true">
          <ProjectMockupGallery slides={daybookSlides} projectName="Daybook" />
        </div>

        {/* Prominent Dedicated Story Section */}
        <section
          aria-labelledby="story-daybook"
          className="reveal-item editorial-card mt-12 rounded-[28px] p-7 sm:p-10"
        >
          <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
            Project Origin
          </p>
          <h2
            id="story-daybook"
            className="mt-2 text-[clamp(1.85rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]"
          >
            The Story Behind <span className="font-editorial font-normal">Daybook</span>
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-[16.5px] leading-[1.72] text-[#111318]/90">
            {PROJECTS.daybook.storyParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* 3-card Problem / Motivation / Solution */}
        <section className="reveal-item mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              label: 'Problem',
              title: 'Fragmented daily tools',
              body: 'Students and young builders routinely split calendars, applications, study logs, finances, workouts, content plans, and habits across disconnected apps—losing clarity every morning.',
            },
            {
              label: 'Motivation',
              title: 'One calm, adaptable home',
              body: 'Built to organize school, career opportunities, routines, schedules, and goals from one central system designed around individual preferences instead of rigid preset routines.',
            },
            {
              label: 'Solution',
              title: 'Modular workspace + AI Assistant',
              body: 'A mobile-first, installable dashboard uniting 10 core modules with an Intelligent Personal Assistant that drafts briefings and proposes schedule changes only with explicit user approval.',
            },
          ].map((card) => (
            <div key={card.label} className="editorial-card rounded-[24px] p-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
                {card.label}
              </p>
              <h2 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#111318]">
                {card.title}
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525866]">
                {card.body}
              </p>
            </div>
          ))}
        </section>

        {/* Existing Features vs Planned Developments */}
        <section className="reveal-item mt-12 rounded-[28px] border border-[#111318]/10 bg-[#efeee9] p-7 sm:p-9">
          <div className="flex items-center gap-2 font-mono text-[11.5px] font-medium tracking-[0.05em] text-[#1e2f47] uppercase">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Existing Features vs. Planned Developments</span>
          </div>
          <div className="mt-5 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-[19px] font-semibold text-[#111318]">
                Core workspace features
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#525866]">
                Personalized Today dashboard, Intelligent Personal Assistant with user-approved
                Planner actions, calendar conflict detection, daily priorities, goal tracking,
                fitness workouts, morning and evening skincare, content planning, career and
                application management, Quick Capture, and private cloud synchronization. Previews
                on this page strictly use fictional sample data (&ldquo;Jordan Ellis&rdquo;).
              </p>
            </div>
            <div className="md:border-l md:border-[#111318]/10 md:pl-8">
              <h2 className="text-[19px] font-semibold text-[#111318]">
                Planned developments (not yet completed)
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#525866]">
                Current roadmap direction extends the Intelligent Personal Assistant to support{' '}
                <strong className="text-[#111318]">
                  OpenAI, Anthropic Claude, Google Gemini, and a custom AI endpoint
                </strong>{' '}
                through a unified model router, shared conversation memory, and controlled
                multi-model collaboration.
              </p>
            </div>
          </div>
        </section>

        {/* 10 Documented Modules */}
        <section className="reveal-item mt-16">
          <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-semibold tracking-[-0.03em] text-[#111318]">
            Ten integrated <span className="font-editorial font-normal">modules.</span>
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {DAYBOOK_MODULES.map((mod) => (
              <div
                key={mod.num}
                className="editorial-card flex gap-4 rounded-[22px] p-6"
              >
                <span className="font-mono text-[12px] font-medium text-[#1e2f47] tabular-nums">
                  {mod.num}
                </span>
                <div>
                  <h3 className="text-[16.5px] font-semibold tracking-[-0.015em] text-[#111318]">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#525866]">
                    {mod.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture & Design Decisions */}
        <section className="reveal-item mt-16 grid gap-8 border-t border-[#111318]/10 pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
              Technical architecture
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
              Frontend built with React, Vite, and Tailwind CSS as a mobile-first, installable
              progressive web app, paired with Firebase Auth and Firestore for private cloud
              workspaces and synchronization, plus server-side Express/AI integrations. Optional
              Google Calendar integration supports timezone and rest-day preferences.
            </p>
          </div>
          <div>
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318]">
              Design decisions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
              Prioritized explicit user control over silent automation: the Intelligent Personal
              Assistant&apos;s Planner proposes schedule changes with conflict checks and awaits
              approval before writing. Modular navigation and configurable summary cards let users
              hide routines they do not need, preserving calm above-the-fold clarity.
            </p>
          </div>
        </section>

        {/* Next Case Study Cross-Link */}
        <div className="mt-16 border-t border-[#111318]/10 pt-10">
          <a
            href="/projects/math-compass"
            onClick={(e) => nav(e, '/projects/math-compass')}
            className="group flex flex-col justify-between gap-4 rounded-[26px] border border-[#111318]/10 bg-[#efeee9] p-7 transition-colors hover:border-[#1e2f47]/40 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[11.5px] text-[#1e2f47]">Previous Case Study</p>
              <p className="mt-1 text-[26px] font-semibold tracking-[-0.025em] text-[#111318]">
                Math <span className="font-editorial font-normal">Compass</span>
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 text-[#525866] transition-transform group-hover:translate-x-1 group-hover:text-[#1e2f47]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
};
