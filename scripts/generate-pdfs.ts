/**
 * Generates clean, print-ready HTML templates for headless Chromium `page.pdf()`
 * so the resulting PDFs embed real TrueType fonts and pass Ghostscript / PDF
 * viewers everywhere without Base-14 font substitution errors:
 * - .playwright-cli/resume-print.html -> public/assets/Patrick-Scallon-Resume.pdf
 * - .playwright-cli/portfolio-print.html -> public/assets/Patrick-Scallon-Portfolio.pdf
 *
 * Strictly omits unconfirmed graduation dates, GPA, and green accents.
 */

import fs from 'node:fs';
import path from 'node:path';

const SHARED_STYLES = `
  @page {
    size: letter;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  html, body {
    margin: 0;
    padding: 0;
    background: #f6f5f1;
    color: #111318;
    font-family: "IBM Plex Sans", "DejaVu Sans", "Liberation Sans", sans-serif;
    font-size: 8.8pt;
    line-height: 1.42;
  }
  .page {
    width: 8.5in;
    height: 11in;
    padding: 0.54in 0.6in 0.48in;
    background: #f6f5f1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    break-after: page;
  }
  .page.resume-page {
    padding: 0.38in 0.54in 0.34in;
  }
  .page.resume-page .section {
    margin-top: 9px;
  }
  .page.resume-page .entry {
    margin-bottom: 6.5px;
  }
  .page.resume-page .lead {
    margin-bottom: 10px;
    font-size: 8.8pt;
    line-height: 1.38;
  }
  .page.resume-page .contact-line {
    margin: 5px 0 8px;
  }
  .page.resume-page .section-label {
    margin-bottom: 6px;
  }
  .page.resume-page ul.clean li,
  .page.resume-page p.body,
  .page.resume-page .kv-line {
    font-size: 8.05pt;
    line-height: 1.36;
  }
  .page.resume-page .cred-row {
    font-size: 7.95pt;
    margin-bottom: 3px;
  }
  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .accent-bar {
    width: 48px;
    height: 3px;
    background: #1e2f47;
    margin-bottom: 14px;
  }
  .accent-bar.wide {
    width: 68px;
    margin-bottom: 18px;
  }
  .eyebrow {
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.4pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #1e2f47;
    margin: 0 0 8px;
  }
  h1.name {
    font-size: 27pt;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.02;
    margin: 0;
  }
  h1.cover-name {
    font-size: 42pt;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 0.98;
    margin: 10px 0 18px;
  }
  .serif-italic {
    font-family: "Cormorant Garamond", "DejaVu Serif", Georgia, serif;
    font-style: italic;
    font-weight: 400;
  }
  .contact-line {
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.4pt;
    color: #525866;
    margin: 8px 0 14px;
  }
  .lead {
    font-size: 9.6pt;
    color: #111318;
    margin: 0 0 18px;
    line-height: 1.48;
  }
  .cover-lead {
    font-size: 12pt;
    color: #525866;
    max-width: 5.8in;
    line-height: 1.55;
    margin: 0 0 34px;
  }
  .section {
    margin-top: 15px;
  }
  .section-first {
    margin-top: 0;
  }
  .section-label {
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.5pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #1e2f47;
    border-bottom: 1px solid #d7d5ce;
    padding-bottom: 4px;
    margin: 0 0 9px;
  }
  .entry {
    margin-bottom: 11px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
  }
  .entry-title {
    font-size: 10.6pt;
    font-weight: 700;
    margin: 0;
    color: #111318;
  }
  .entry-date {
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.4pt;
    color: #525866;
    white-space: nowrap;
  }
  .entry-sub {
    font-size: 8.6pt;
    color: #1e2f47;
    margin: 2px 0 4px;
  }
  ul.clean {
    margin: 3px 0 0 14px;
    padding: 0;
  }
  ul.clean li {
    margin-bottom: 2.5px;
    font-size: 8.6pt;
    line-height: 1.4;
    color: #262b35;
  }
  p.body {
    font-size: 8.7pt;
    line-height: 1.44;
    color: #262b35;
    margin: 3px 0 0;
  }
  .metrics {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
    border-top: 1px solid #d7d5ce;
    border-bottom: 1px solid #d7d5ce;
    padding: 20px 0;
    margin: 10px 0 32px;
  }
  .metric-val {
    font-size: 17pt;
    font-weight: 700;
    color: #111318;
    margin: 0;
  }
  .metric-lbl {
    font-size: 7.8pt;
    color: #525866;
    margin: 3px 0 0;
  }
  .toc-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .toc-list li {
    display: flex;
    gap: 16px;
    padding: 10px 0;
    border-bottom: 1px solid #e6e4de;
    font-size: 10pt;
  }
  .toc-num {
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    color: #1e2f47;
    font-size: 8.5pt;
    min-width: 24px;
  }
  .cred-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 5px;
    font-size: 8.8pt;
  }
  .book-card {
    border-left: 2.5px solid #1e2f47;
    padding-left: 11px;
    margin-bottom: 10px;
  }
  .book-card.burgundy {
    border-left-color: #7c2d36;
  }
  .book-title {
    font-size: 9.2pt;
    font-weight: 700;
    color: #111318;
    margin: 0 0 2px;
  }
  .book-note {
    font-size: 8.3pt;
    color: #262b35;
    line-height: 1.4;
    margin: 0;
  }
  .kv-line {
    font-size: 8.4pt;
    line-height: 1.42;
    margin: 0 0 4px;
    color: #262b35;
  }
  .kv-line strong {
    color: #111318;
  }
  .page-footer {
    border-top: 1px solid #d7d5ce;
    padding-top: 8px;
    margin-top: 16px;
    display: flex;
    justify-content: space-between;
    font-family: "IBM Plex Mono", "DejaVu Sans Mono", monospace;
    font-size: 7pt;
    color: #525866;
  }
`;

export function buildResumeHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Patrick Scallon - Resume</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <main class="page resume-page">
    <div>
      <div class="accent-bar"></div>
      <p class="eyebrow">Résumé</p>
      <h1 class="name">Patrick <span class="serif-italic">Scallon</span></h1>
      <p class="contact-line">
        Scotts Hill, TN &nbsp;|&nbsp; 731-316-5025 &nbsp;|&nbsp; patrick.scallon7@gmail.com &nbsp;|&nbsp; linkedin.com/in/patrick-scallon-303199440
      </p>
      <p class="lead">
        Entrepreneur currently studying at Liberty University, and aspiring finance and real estate professional focused on value-added operations, commercial property fundamentals, and practical software products.
      </p>

      <section class="section">
        <h2 class="section-label">Experience &amp; Operations</h2>
        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Chef King&#39;s Table</h3>
            <span class="entry-date">May 2020 – Present</span>
          </div>
          <p class="entry-sub">Founder &amp; Operator &nbsp;|&nbsp; Scotts Hill, TN</p>
          <ul class="clean">
            <li>Built a specialty food venture from homegrown jalapeños into Cowboy Candy and specialty caramel sauce.</li>
            <li>Managed agricultural cultivation, harvesting, quality control, packaging, branding, pricing, and direct marketing.</li>
            <li>Sold directly at farmers markets and independently secured commercial retail placement in two local stores.</li>
          </ul>
        </div>

        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Nashville Parks and Recreation</h3>
            <span class="entry-date">May 2025 – Aug 2025</span>
          </div>
          <p class="entry-sub">Adaptive Recreation Program Assistant &nbsp;|&nbsp; Nashville, TN</p>
          <ul class="clean">
            <li>Supported adults with developmental disabilities across aquatic and community recreation programs.</li>
            <li>Taught rules, demonstrated activities, adapted assistance, encouraged inclusion, and resolved conflicts calmly.</li>
            <li>Complemented by approximately three years of separate informal disability support prior to formal seasonal employment.</li>
          </ul>
        </div>
      </section>

      <section class="section">
        <h2 class="section-label">Selected Software Builds</h2>
        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Math Compass</h3>
            <span class="entry-date">2026</span>
          </div>
          <p class="body">
            AI-assisted educational technology platform created from personal experience moving frequently as a Gold Star child. Designed around 10 mathematics tracks (50 lessons), adaptive diagnostic checkups, 33 formulas with 13 interactive calculators, worked steps, mistakes review, printable worksheets, and context-aware AI Math Coach (React, TypeScript, Vite, Tailwind, Firebase, Gemini, Vercel).
          </p>
        </div>

        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Daybook</h3>
            <span class="entry-date">2026</span>
          </div>
          <p class="body">
            An integrated personal productivity workspace with an intelligent AI assistant — built from wanting greater structure around fitness, skincare, schedules, and routines. Consolidates Today briefing, calendar conflict detection, Focus Command Center, Life Hub, Content Planner, Health &amp; Routines, Weekly Progress reviews, Quick Capture, and an Intelligent Personal Assistant with user-approved Planner actions.
          </p>
        </div>
      </section>

      <section class="section">
        <h2 class="section-label">Education, Training &amp; Certifications</h2>
        <div class="cred-row">
          <span><strong>Liberty University</strong> — Currently studying</span>
          <span class="entry-date">Active</span>
        </div>
        <div class="cred-row">
          <span><strong>Tennessee State University</strong> — New Farmer Academy Graduate (youngest participant to complete)</span>
          <span class="entry-date">Completed</span>
        </div>
        <div class="cred-row">
          <span><strong>Project Destined</strong> — Commercial Real Estate Fundamentals, Level I (Industry Training; not an internship)</span>
          <span class="entry-date">December 2026</span>
        </div>
        <div class="cred-row">
          <span><strong>Google AI Professional Certificate</strong> — 8 Courses · Coursera ID: FOT9CGF0VTC9</span>
          <span class="entry-date">Dec 9, 2026</span>
        </div>
        <div class="cred-row">
          <span><strong>Google AI Essentials</strong> — Specialization Certificate · 5 Courses · Coursera ID: 3AWD44P0QX96</span>
          <span class="entry-date">Nov 29, 2026</span>
        </div>
        <div class="cred-row">
          <span><strong>Claude Academy</strong> — 8 courses, 75 lessons, Estimated duration: 14 hours 15 minutes · 6 badges &amp; 2 coursework</span>
          <span class="entry-date">Dec 29–30, 2026</span>
        </div>
      </section>

      <section class="section">
        <h2 class="section-label">Capabilities, Reading &amp; Interests</h2>
        <p class="kv-line"><strong>Business &amp; Finance:</strong> Commercial property analysis, operating income and expenses (NOI fundamentals), market research, investment evaluation, retail sales, pricing, negotiation.</p>
        <p class="kv-line"><strong>Technology &amp; Languages:</strong> React, TypeScript, Vite, Tailwind CSS, AI-assisted product workflows, Firebase architecture, introductory Spanish.</p>
        <p class="kv-line"><strong>Favorite Books:</strong> <em>The Psychology of Money</em> (Morgan Housel), <em>The Black Swan</em> (Nassim Nicholas Taleb), <em>The Courage to Be Disliked</em> (Ichiro Kishimi &amp; Fumitake Koga).</p>
        <p class="kv-line"><strong>Personal Interests:</strong> Chess (Arena Candidate Master, ACM; Free Chess Lessons resource with 5,000+ lessons), Reading, Traveling, and Classical Music (Mozart Requiem K. 626, Holst Brook Green Suite H. 190, Bach Cello Suite No. 1 Prelude BWV 1007).</p>
      </section>
    </div>

    <footer class="page-footer">
      <span>Patrick Scallon &nbsp;|&nbsp; Résumé</span>
      <span>Generated from canonical portfolio records</span>
    </footer>
  </main>
</body>
</html>`;
}

export function buildPortfolioHtml(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Patrick Scallon - Full Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,400;1,500&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <!-- Page 1: Cover & Contents -->
  <section class="page">
    <div>
      <div style="margin-top: 0.7in;">
        <div class="accent-bar wide"></div>
        <p class="eyebrow">Full Portfolio Dossier</p>
        <h1 class="cover-name">Patrick<br /><span class="serif-italic">Scallon</span></h1>
        <p class="cover-lead">
          Aspiring finance and real estate professional, founder of Chef King&#39;s Table, and software builder behind Math Compass and Daybook.
        </p>

        <div class="metrics">
          <div>
            <p class="metric-val">6+ yrs</p>
            <p class="metric-lbl">Chef King&#39;s Table</p>
          </div>
          <div>
            <p class="metric-val">2</p>
            <p class="metric-lbl">Independent Retail Stores</p>
          </div>
          <div>
            <p class="metric-val">Youngest</p>
            <p class="metric-lbl">TSU New Farmer Grad</p>
          </div>
          <div>
            <p class="metric-val">Level I</p>
            <p class="metric-lbl">Project Destined CRE</p>
          </div>
        </div>

        <h2 class="section-label">Contents</h2>
        <ul class="toc-list">
          <li><span class="toc-num">01</span><span>Background &amp; Executive Summary</span></li>
          <li><span class="toc-num">02</span><span>Professional Experience — Chef King&#39;s Table &amp; Nashville Parks</span></li>
          <li><span class="toc-num">03</span><span>Industry Training — Project Destined CRE Fundamentals Level I</span></li>
          <li><span class="toc-num">04</span><span>Case Study — Math Compass (EdTech &amp; AI-Assisted Learning)</span></li>
          <li><span class="toc-num">05</span><span>Case Study — Daybook (Personal Productivity Dashboard)</span></li>
          <li><span class="toc-num">06</span><span>Research Classification, Favorite Books &amp; Interests</span></li>
        </ul>
      </div>
    </div>

    <footer class="page-footer">
      <span>Scotts Hill, TN &nbsp;|&nbsp; patrick.scallon7@gmail.com &nbsp;|&nbsp; linkedin.com/in/patrick-scallon-303199440</span>
      <span>Page 1 of 3</span>
    </footer>
  </section>

  <!-- Page 2: Experience, Training & Education -->
  <section class="page">
    <div>
      <section class="section section-first">
        <h2 class="section-label">Experience &amp; Operations</h2>
        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Chef King&#39;s Table</h3>
            <span class="entry-date">May 2020 – Present</span>
          </div>
          <p class="entry-sub">Founder &amp; Operator &nbsp;|&nbsp; Scotts Hill, TN</p>
          <p class="body">
            Specialty value-added food venture started in May 2020 in Scotts Hill, TN. Progressed across four operating stages: (01) Agricultural Production of homegrown jalapeños, (02) Product Development &amp; Quality Control for Cowboy Candy and specialty caramel sauce, (03) Brand, Pricing &amp; Direct Sales at farmers markets, and (04) Commercial Retail Placement in two independent local stores.
          </p>
        </div>

        <div class="entry" style="margin-top: 18px;">
          <div class="entry-head">
            <h3 class="entry-title">Nashville Parks and Recreation</h3>
            <span class="entry-date">May 2025 – August 2025</span>
          </div>
          <p class="entry-sub">Adaptive Recreation Program Assistant &nbsp;|&nbsp; Nashville, TN</p>
          <p class="body">
            Supported adults with developmental disabilities across aquatic and community recreation activities. Taught rules, demonstrated activities, adapted assistance, encouraged inclusion, and resolved conflicts calmly. Separately completed approximately three years of informal disability support prior to formal paid employment.
          </p>
        </div>
      </section>

      <section class="section" style="margin-top: 26px;">
        <h2 class="section-label">Industry Training — Not an Internship</h2>
        <div class="entry">
          <div class="entry-head">
            <h3 class="entry-title">Project Destined — Commercial Real Estate Fundamentals, Level I</h3>
            <span class="entry-date">December 2026</span>
          </div>
          <p class="body">
            Completed Level I industry training covering commercial property analysis, operating income and expenses (NOI fundamentals), investment evaluation, and market research. Only Level I is claimed as completed.
          </p>
        </div>
      </section>

      <section class="section" style="margin-top: 26px;">
        <h2 class="section-label">Education &amp; Certifications</h2>
        <ul class="clean">
          <li><strong>Liberty University</strong> — Currently studying.</li>
          <li><strong>Tennessee State University</strong> — New Farmer Academy Graduate (youngest participant to complete).</li>
          <li><strong>Google AI Professional Certificate</strong> — 8 Courses · Completed Dec 9, 2026 (Coursera ID: FOT9CGF0VTC9).</li>
          <li><strong>Google AI Essentials</strong> — Specialization Certificate · 5 Courses · Completed Nov 29, 2026 (Coursera ID: 3AWD44P0QX96).</li>
          <li><strong>Claude Academy</strong> — 8 courses, 75 lessons, Estimated duration: 14 hours 15 minutes · 6 completion badges (Dec 29–30, 2026): AI Fluency, Claude 101, Claude Code 101, Building Effective Human-Agent Teams (Beta), Introduction to Claude Cowork, Introduction to Claude Tag; plus 2 completed coursework modules without badges (Introduction to Subagents, Introduction to Agent Skills).</li>
        </ul>
      </section>

      <section class="section" style="margin-top: 26px;">
        <h2 class="section-label">Core Capabilities</h2>
        <p class="kv-line"><strong>Business &amp; Finance:</strong> Commercial property evaluation, NOI fundamentals, market research, retail operations, pricing, negotiation.</p>
        <p class="kv-line"><strong>Software &amp; AI:</strong> React, TypeScript, Vite, Tailwind CSS, Firebase architecture, Gemini API workflows, Vercel deployment.</p>
        <p class="kv-line"><strong>Languages:</strong> English (native), Spanish (introductory).</p>
      </section>
    </div>

    <footer class="page-footer">
      <span>Patrick Scallon &nbsp;|&nbsp; Full Portfolio Dossier</span>
      <span>Page 2 of 3</span>
    </footer>
  </section>

  <!-- Page 3: Case Studies, Research, Favorite Books & Interests -->
  <section class="page">
    <div>
      <section class="section section-first">
        <h2 class="section-label">Case Study 01 — Math Compass</h2>
        <p class="body">
          <strong>Origin:</strong> Built from personal experience moving frequently as a Gold Star child in a military family and experiencing gaps in mathematics foundations. Application URL: math-compass-d3sokufxx-patrick-bef5.vercel.app.
        </p>
        <p class="body" style="margin-top: 6px;">
          <strong>Scope:</strong> 10 mathematics tracks (50 lessons), adaptive diagnostic checkup, worked examples, step-by-step solutions, unit mastery tests, daily warm-ups, timed sprints, mistakes review queue, printable worksheets, completion certificates, 33 formulas (13 interactive calculators), and context-aware AI Math Coach with voice input and read-aloud. Built with React, TypeScript, Vite, Tailwind, Motion, Firebase, Express/Gemini, and Vercel. Documentation reports 24 math utility tests.
        </p>
      </section>

      <section class="section" style="margin-top: 22px;">
        <h2 class="section-label">Case Study 02 — Daybook</h2>
        <p class="body">
          <strong>Overview:</strong> An integrated personal productivity workspace with an intelligent AI assistant—born from wanting disciplined consistency across schedules, fitness, skincare, and waking up on time. Combines Today briefing, Intelligent Personal Assistant (contextual chat, voice, image uploads, web search, user-approved Planner actions), Focus Command Center, Calendar with conflict detection, Life Hub, Content Planner, Health &amp; Routines, Progress &amp; Review, Quick Capture, and customizable workspaces.
        </p>
        <p class="body" style="margin-top: 6px;">
          <strong>Planned Future Direction:</strong> Unified multi-model router extending the Intelligent Personal Assistant across OpenAI, Anthropic Claude, Google Gemini, and a custom endpoint with shared memory and controlled collaboration (planned upgrade, not yet completed). Demonstration previews strictly use fictional sample data.
        </p>
      </section>

      <section class="section" style="margin-top: 22px;">
        <h2 class="section-label">My Three Favorite Books</h2>
        <div class="book-card">
          <p class="book-title">1. The Psychology of Money — Morgan Housel</p>
          <p class="book-note">I like this book because it explores how our emotions, habits and decisions shape our financial success. It emphasizes the importance of patience, discipline and long-term thinking when building wealth.</p>
        </div>
        <div class="book-card burgundy">
          <p class="book-title">2. The Black Swan — Nassim Nicholas Taleb</p>
          <p class="book-note">I like this book because it challenges conventional thinking about risk and uncertainty. It encourages me to consider unexpected possibilities and approach business and investment decisions with greater adaptability.</p>
        </div>
        <div class="book-card">
          <p class="book-title">3. The Courage to Be Disliked — Ichiro Kishimi and Fumitake Koga</p>
          <p class="book-note">I like this book because it challenges the idea that personal fulfilment depends on the approval of others. Its perspective on individuality, personal responsibility and developing the confidence to pursue your own ambitions resonates with me.</p>
        </div>
      </section>

      <section class="section" style="margin-top: 20px;">
        <h2 class="section-label">Research Classification &amp; Personal Interests</h2>
        <p class="body">
          <strong>Working Papers (Not Peer-Reviewed or Externally Published):</strong> (1) <em>No Music Is Inferior: Taste, Difference, and Belonging in Music</em> (Sep 20, 2026 listing; PDF displays Nov 20, 2026 · 7 pp., Spotify playlist archive of 1,200+ songs); (2) <em>Ralph Lauren: History, Family, Leadership and Counterfeits</em> (Dec 29, 2026 · 7 pp., history, governance, FY2025 revenue, and IP protection).
        </p>
        <p class="body" style="margin-top: 5px;">
          <strong>Full Library Classification:</strong> 2 Working Papers, 2 Original Briefs, 2 Learning Exercises, and 17 Research Interests. No fabricated citations, user counts, testimonials, or unconfirmed credentials.
        </p>
        <p class="body" style="margin-top: 5px;">
          <strong>Personal Interests:</strong> Chess (Arena Candidate Master, ACM; Free Chess Lessons resource with 5,000+ lessons — kept under Interests, not featured software projects), Reading, Traveling (Newport, RI &amp; Tokyo, Japan — 2026), and Classical Music (Mozart Requiem K. 626, Holst Brook Green Suite H. 190, Bach Cello Suite No. 1 Prelude BWV 1007).
        </p>
      </section>
    </div>

    <footer class="page-footer">
      <span>Patrick Scallon &nbsp;|&nbsp; Full Portfolio Dossier</span>
      <span>Page 3 of 3</span>
    </footer>
  </section>
</body>
</html>`;
}

const outDir = path.resolve(process.cwd(), '.playwright-cli');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'resume-print.html'), buildResumeHtml(), 'utf8');
fs.writeFileSync(path.join(outDir, 'portfolio-print.html'), buildPortfolioHtml(), 'utf8');
console.log('Wrote .playwright-cli/resume-print.html and .playwright-cli/portfolio-print.html');
