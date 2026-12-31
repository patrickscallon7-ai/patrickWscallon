import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { FloatingNav } from './components/FloatingNav';
import { SiteFooter } from './components/SiteFooter';
import { useSiteScrollMotion } from './components/ScrollMotionController';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ResearchPage } from './pages/ResearchPage';
import { ResearchPaperPage } from './pages/ResearchPaperPage';
import { EducationPage } from './pages/EducationPage';
import { InterestsPage } from './pages/InterestsPage';
import { LibraryPage } from './pages/LibraryPage';
import { ContactPage } from './pages/ContactPage';
import { resolveRoute, syncDocumentMeta, type RoutePath } from './utils/router';

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => {
    if (typeof window === 'undefined') return '/';
    const resolved = resolveRoute(window.location.pathname);
    if (resolved.redirected) {
      window.history.replaceState({}, '', resolved.path);
    }
    return resolved.path;
  });

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const scrollTopInstant = useCallback(() => {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
  }, []);

  const navigate = useCallback(
    (nextPath: RoutePath) => {
      if (typeof window === 'undefined') return;
      const resolved = resolveRoute(nextPath);
      if (window.location.pathname !== resolved.path) {
        window.history.pushState({}, '', resolved.path);
      }
      setRoute(resolved.path);
      scrollTopInstant();
    },
    [scrollTopInstant]
  );

  // Sync document meta & popstate
  useEffect(() => {
    syncDocumentMeta(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      const resolved = resolveRoute(window.location.pathname);
      if (resolved.redirected) {
        window.history.replaceState({}, '', resolved.path);
      }
      setRoute(resolved.path);
      scrollTopInstant();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollTopInstant]);

  // Zero-re-render 2px slate-navy scroll-progress hairline driven directly via ref
  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  // Coordinated scroll-driven parallax, scale, and staggered progressive reveals across all pages
  useSiteScrollMotion(route);

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage />;
      case '/experience':
        return <ExperiencePage />;
      case '/projects':
        return <ProjectsPage onNavigate={navigate} />;
      case '/projects/math-compass':
        return <ProjectCaseStudyPage projectKey="math-compass" onNavigate={navigate} />;
      case '/projects/daybook':
        return <ProjectCaseStudyPage projectKey="daybook" onNavigate={navigate} />;
      case '/research':
        return <ResearchPage onNavigate={navigate} />;
      case '/research/music':
        return <ResearchPaperPage paperKey="music" onNavigate={navigate} />;
      case '/research/ralph-lauren':
        return <ResearchPaperPage paperKey="ralph-lauren" onNavigate={navigate} />;
      case '/education':
        return <EducationPage />;
      case '/interests':
        return <InterestsPage />;
      case '/library':
        return <LibraryPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#f6f5f1] text-[#111318]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#111318] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>

        {/* Subtle 2px slate-navy scroll-progress hairline (ref-driven, zero re-renders) */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="no-print pointer-events-none fixed top-0 left-0 right-0 z-[55] h-[2px] origin-left bg-[#1e2f47]"
          style={{ transform: 'scaleX(0)' }}
        />

        <FloatingNav currentPath={route} onNavigate={navigate} />

        <main id="main-content" className="flex-1">
          <motion.div
            key={route}
            initial={{ opacity: 0.94, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </main>

        <SiteFooter onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
