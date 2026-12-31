import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { RoutePath } from '../utils/router';

interface SiteFooterProps {
  onNavigate: (path: RoutePath) => void;
}

const FOOTER_COLUMNS: { heading: string; links: { label: string; path: RoutePath }[] }[] = [
  {
    heading: 'Profile',
    links: [
      { label: 'Home', path: '/' },
      { label: 'About Me', path: '/about' },
      { label: 'Professional Experience', path: '/experience' },
    ],
  },
  {
    heading: 'Work & Study',
    links: [
      { label: 'Projects', path: '/projects' },
      { label: 'Research & Publications', path: '/research' },
      { label: 'Education & Certifications', path: '/education' },
    ],
  },
  {
    heading: 'More',
    links: [
      { label: 'Personal Interests', path: '/interests' },
      { label: 'Document Library', path: '/library' },
      { label: 'Contact', path: '/contact' },
    ],
  },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="no-print border-t border-[#111318]/10 bg-[#efeee9]/80">
      <div className="mx-auto max-w-[1120px] px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-block text-[26px] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              Patrick <span className="font-editorial font-normal">Scallon</span>
            </a>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#525866]">
              Aspiring finance and real estate professional, founder of Chef King&apos;s Table, and
              software builder based in {PROFILE.location}.
            </p>
            <p className="mt-4 font-mono text-[12px] text-[#525866] tabular-nums">
              {PROFILE.location} · {PROFILE.coordinates}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h2 className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#525866] uppercase">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        onClick={(e) => handleNav(e, link.path)}
                        className="text-[14px] text-[#111318]/85 transition-colors hover:text-[#1e2f47]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#111318]/10 pt-8 text-[13px] text-[#525866] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. Personal portfolio.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111318]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111318]"
            >
              Instagram
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1e2f47]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
