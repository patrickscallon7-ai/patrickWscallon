import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { isProjectsActive, isResearchActive, type RoutePath } from '../utils/router';

interface FloatingNavProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

const CENTER_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Research', path: '/research' },
  { label: 'Education', path: '/education' },
  { label: 'Interests', path: '/interests' },
  { label: 'Library', path: '/library' },
];

const MOBILE_LINKS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  ...CENTER_LINKS,
  { label: 'Contact', path: '/contact' },
];

export const FloatingNav: React.FC<FloatingNavProps> = ({ currentPath, onNavigate }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
    setDrawerOpen(false);
  };

  return (
    <header className="no-print fixed top-4 left-0 right-0 z-50 px-4">
      <div className="editorial-nav mx-auto flex h-14 max-w-[1080px] items-center justify-between gap-6 rounded-full px-5 lg:px-6">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="shrink-0 whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-[#111318] transition-opacity hover:opacity-75"
        >
          Patrick Scallon
        </a>

        {/* Zone 2: Desktop single-line 7 concise nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
          {CENTER_LINKS.map((link) => {
            const active =
              link.path === '/projects'
                ? isProjectsActive(currentPath)
                : link.path === '/research'
                  ? isResearchActive(currentPath)
                  : currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors ${
                  active ? 'text-[#1e2f47]' : 'text-[#525866] hover:text-[#111318]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] rounded-full bg-[#1e2f47]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA on desktop + Menu toggle below lg */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#111318] px-5 py-2 text-[13px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47] lg:inline-flex lg:items-center"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111318]/12 bg-white/70 text-[#111318] transition-colors hover:bg-white lg:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile/tablet drawer listing all 9 top-level pages */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="editorial-nav mx-auto mt-2 max-w-[1080px] rounded-3xl p-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {MOBILE_LINKS.map((link) => {
              const active =
                link.path === '/projects'
                  ? isProjectsActive(currentPath)
                  : link.path === '/research'
                    ? isResearchActive(currentPath)
                    : currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-[14px] font-medium transition-colors ${
                    active
                      ? 'bg-[#1e2f47]/10 text-[#1e2f47]'
                      : 'text-[#111318] hover:bg-[#111318]/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="font-mono text-[11px] text-[#1e2f47]">Current</span>
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
