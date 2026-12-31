import React, { useState } from 'react';
import { ArrowUpRight, Download, Eye } from 'lucide-react';
import { PdfViewerModal } from '../components/PdfViewerModal';
import {
  CERTIFICATIONS,
  CLAUDE_ACADEMY_COURSES,
  CLAUDE_ACADEMY_SUMMARY,
  SKILLS_MATRIX,
} from '../data/portfolioData';
import { triggerPdfDownload } from '../utils/downloadPdf';
import { filterSkills } from '../utils/portfolioLogic';

const SKILL_CATEGORIES = [
  'All',
  'Business & Finance',
  'Operations & Leadership',
  'Technology',
  'Languages',
] as const;

export const EducationPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activePdf, setActivePdf] = useState<{
    title: string;
    subtitle: string;
    pdfUrl: string;
    downloadFilename: string;
  } | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const visibleSkills = filterSkills(SKILLS_MATRIX, activeCategory);
  const googleCerts = CERTIFICATIONS.filter((c) => c.provider === 'Google');

  const handleCertDownload = async (
    id: string,
    pdfUrl: string,
    filename: string
  ) => {
    const ok = await triggerPdfDownload(pdfUrl, filename);
    if (ok) {
      setDownloadedId(id);
      window.setTimeout(() => {
        setDownloadedId((curr) => (curr === id ? null : curr));
      }, 2800);
    }
  };

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header className="reveal-item max-w-3xl" data-scroll-speed="-0.025">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Education &amp; Credentials
          </p>
          <h1 className="mt-3 text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[0.98] font-semibold tracking-[-0.038em] text-[#111318]">
            A commitment to{' '}
            <span className="font-editorial font-normal">continuous learning.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#525866]">
            University coursework, industry training, and verified AI credentials built alongside
            hands-on operating experience.
          </p>
        </header>

        {/* Academic & Industry Training */}
        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <article
            data-scroll-speed="0.025"
            className="reveal-item editorial-card rounded-[28px] p-7 sm:p-8"
          >
            <p className="font-mono text-[11.5px] text-[#1e2f47]">Current Studies</p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.025em] text-[#111318]">
              Liberty University
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#111318]/85">
              Currently studying at Liberty University
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#525866]">
              Continuing studies alongside entrepreneurship in Tennessee, with growing focus on
              finance, real estate fundamentals, and practical software.
            </p>
          </article>

          <article
            data-scroll-speed="-0.015"
            className="reveal-item editorial-card rounded-[28px] p-7 sm:p-8"
          >
            <p className="font-mono text-[11.5px] text-[#1e2f47]">Agricultural Business Program</p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.025em] text-[#111318]">
              Tennessee State University
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#111318]/85">
              New Farmer Academy Graduate
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#525866]">
              Youngest participant to complete the program, strengthening agricultural production,
              small-farm planning, and value-added product execution for Chef King&apos;s Table.
            </p>
          </article>

          <article
            data-scroll-speed="0.03"
            className="reveal-item editorial-card rounded-[28px] p-7 sm:p-8"
          >
            <p className="font-mono text-[11.5px] text-[#1e2f47]">
              Completed Training · Not an Internship
            </p>
            <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.025em] text-[#111318]">
              Project Destined
            </h2>
            <p className="mt-1 text-[15px] font-medium text-[#111318]/85">
              Commercial Real Estate Fundamentals Level I · December 2026
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#525866]">
              Completed Level I industry training covering property analysis, operating income and
              expenses (NOI fundamentals), investment evaluation, and submarket research. Only
              Level I is claimed as completed.
            </p>
          </article>
        </section>

        {/* Google AI Verified Certificates */}
        <section className="mt-16" aria-labelledby="google-certifications-heading">
          <div className="reveal-item max-w-2xl" data-scroll-x="0.04">
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
              Google via Coursera
            </p>
            <h2
              id="google-certifications-heading"
              className="mt-2 text-[clamp(2rem,3.6vw,2.8rem)] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              Verified <span className="font-editorial font-normal">Google AI certificates.</span>
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {googleCerts.map((cert, i) => (
              <article
                key={cert.id}
                data-scroll-speed={i === 1 ? '-0.015' : '0.015'}
                className="reveal-item editorial-card flex flex-col justify-between rounded-[28px] p-6 sm:p-8"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#1e2f47]">{cert.eyebrow}</p>
                  <h3 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.025em] text-[#111318]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] font-medium text-[#111318]/85">
                    {cert.subtitle}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#525866]">
                    {cert.description}
                  </p>

                  <div className="mt-5 border-t border-[#111318]/8 pt-4">
                    <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#525866] uppercase">
                      Courses Completed
                    </p>
                    <ul className="mt-2.5 grid gap-1.5 text-[12.5px] text-[#111318]/90 sm:grid-cols-2">
                      {cert.courses.map((course) => (
                        <li key={course} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]"
                          />
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 break-all font-mono text-[10.5px] text-[#525866]">
                    ID: {cert.credentialId}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#111318]/8 pt-5">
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-2 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View Certificate
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCertDownload(cert.id, cert.pdfUrl, cert.downloadFilename)
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#111318] transition-colors hover:bg-[#efeee9]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {downloadedId === cert.id ? 'Saved' : 'Download PDF'}
                  </button>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-3 py-2 font-mono text-[11.5px] text-[#1e2f47] hover:underline"
                  >
                    {cert.verifyLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Claude Academy Credentials & Coursework (8 courses, 75 lessons, 14h 15m est., 6 badges) */}
        <section className="mt-20" aria-labelledby="claude-academy-heading">
          <div className="reveal-item max-w-3xl" data-scroll-x="-0.03">
            <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
              Anthropic · Claude Academy
            </p>
            <h2
              id="claude-academy-heading"
              className="mt-2 text-[clamp(2rem,3.6vw,2.8rem)] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              Claude Academy{' '}
              <span className="font-editorial font-normal">credentials &amp; coursework.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#525866]">
              Focused coursework spanning AI fluency, everyday collaboration, agentic coding, and
              human-agent teamwork—paired with six verifiable completion badges and two additional
              completed courses.
            </p>
          </div>

          {/* Aggregate metrics strip */}
          <div
            data-scroll-scale="true"
            className="reveal-item mt-8 rounded-[24px] border border-[#111318]/10 bg-[#efeee9] p-6 sm:p-7"
          >
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              <div>
                <p className="font-mono text-[24px] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums sm:text-[28px]">
                  {CLAUDE_ACADEMY_SUMMARY.totalCourses}
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#111318]">
                  Courses completed
                </p>
                <p className="text-[12px] text-[#525866]">6 badged · 2 coursework</p>
              </div>
              <div>
                <p className="font-mono text-[24px] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums sm:text-[28px]">
                  {CLAUDE_ACADEMY_SUMMARY.totalLessons}
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#111318]">Lessons covered</p>
                <p className="text-[12px] text-[#525866]">Across all 8 courses</p>
              </div>
              <div>
                <p className="whitespace-nowrap font-mono text-[24px] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums sm:text-[28px]">
                  {CLAUDE_ACADEMY_SUMMARY.estimatedDurationShort}
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#111318]">
                  Estimated duration
                </p>
                <p className="text-[12px] text-[#525866]">
                  {CLAUDE_ACADEMY_SUMMARY.estimatedDurationLabel}
                </p>
              </div>
              <div>
                <p className="font-mono text-[24px] font-semibold tracking-[-0.03em] text-[#111318] tabular-nums sm:text-[28px]">
                  {CLAUDE_ACADEMY_SUMMARY.totalBadges}
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#111318]">
                  Completion badges
                </p>
                <p className="text-[12px] text-[#525866]">Original PDFs &amp; links</p>
              </div>
            </div>
          </div>

          {/* 8 Course Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CLAUDE_ACADEMY_COURSES.map((course, idx) => (
              <article
                key={course.id}
                data-scroll-speed={idx % 2 === 0 ? '0.012' : '-0.012'}
                className="reveal-item editorial-card flex flex-col justify-between rounded-[26px] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className={course.hasBadge ? 'text-[#1e2f47]' : 'text-[#525866]'}>
                      {course.hasBadge
                        ? `${course.provider} · Verified Badge`
                        : `${course.provider} · Completed Coursework (No Badge)`}
                    </span>
                    <span className="text-[#525866] tabular-nums">
                      Estimated duration: {course.estimatedDuration}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[20.5px] leading-snug font-semibold tracking-[-0.02em] text-[#111318]">
                    {course.title}
                  </h3>

                  <p className="mt-1 font-mono text-[11.5px] text-[#525866]">
                    {course.completedDate
                      ? `Issued ${course.completedDate}`
                      : 'Coursework completed · No badge issued'}
                  </p>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#525866]">
                    {course.description}
                  </p>

                  <div className="mt-4 border-t border-[#111318]/8 pt-4">
                    <p className="font-mono text-[10.5px] tracking-[0.06em] text-[#525866] uppercase">
                      Practical Skills Developed
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[12.5px] text-[#111318]/90">
                      {course.skills.map((skill) => (
                        <li key={skill} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e2f47]"
                          />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {course.credentialId && (
                    <p className="mt-4 break-all font-mono text-[10.5px] text-[#525866]">
                      ID: {course.credentialId}
                    </p>
                  )}
                </div>

                {course.hasBadge && course.badgePdfUrl && course.verifyUrl && course.downloadFilename ? (
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#111318]/8 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePdf({
                          title: `Claude Academy — ${course.title}`,
                          subtitle: `${course.provider} · Issued ${course.completedDate ?? ''} · Estimated duration: ${course.estimatedDuration}`,
                          pdfUrl: course.badgePdfUrl!,
                          downloadFilename: course.downloadFilename!,
                        })
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-1.5 text-[12.5px] font-medium text-[#f6f5f1] transition-colors hover:bg-[#1e2f47]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      View Badge
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCertDownload(
                          course.id,
                          course.badgePdfUrl!,
                          course.downloadFilename!
                        )
                      }
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#111318] transition-colors hover:bg-[#efeee9]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {downloadedId === course.id ? 'Saved' : 'Download PDF'}
                    </button>
                    <a
                      href={course.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[11.5px] text-[#1e2f47] hover:underline"
                    >
                      Verify Badge
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <p className="mt-5 border-t border-[#111318]/8 pt-4 font-mono text-[11px] text-[#525866]">
                    Completed coursework entry — no external badge or verification link issued for
                    this module.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <PdfViewerModal
          open={Boolean(activePdf)}
          title={activePdf?.title ?? ''}
          subtitle={activePdf?.subtitle}
          pdfUrl={activePdf?.pdfUrl ?? ''}
          downloadFilename={activePdf?.downloadFilename ?? 'certificate.pdf'}
          onClose={() => setActivePdf(null)}
        />

        {/* Filterable Skills & Capabilities Matrix */}
        <section className="reveal-item mt-20">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
                Capabilities Matrix
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,2.8rem)] font-semibold tracking-[-0.03em] text-[#111318]">
                Skills &amp; <span className="font-editorial font-normal">languages.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
              {SKILL_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      active
                        ? 'bg-[#111318] text-[#f6f5f1]'
                        : 'border border-[#111318]/12 bg-white/80 text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSkills.map((skill) => (
              <div
                key={skill.name}
                className="editorial-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#1e2f47]">
                    {skill.category} · {skill.level}
                  </p>
                  <h3 className="mt-1.5 text-[16px] font-semibold text-[#111318]">
                    {skill.name}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] text-[#525866]">{skill.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
