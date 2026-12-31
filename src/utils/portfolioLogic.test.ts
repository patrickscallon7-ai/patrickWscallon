import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildMailtoHref,
  clampParallaxOffset,
  countByType,
  filterResearchItems,
  filterSkills,
  validateContactForm,
  wrapTimelineIndex,
} from './portfolioLogic';
import { isProjectsActive, isResearchActive, resolveRoute } from './router';
import {
  CERTIFICATIONS,
  CLASSICAL_REPERTOIRE,
  CLAUDE_ACADEMY_COURSES,
  CLAUDE_ACADEMY_SUMMARY,
  INTEREST_MEDIA,
  JAPAN_TRIP_PHOTOS,
  NEWPORT_TRIP_PHOTOS,
  PROFILE,
  RESEARCH_INTERESTS_COUNT,
  RESEARCH_ITEMS,
  SKILLS_MATRIX,
  WORKING_PAPERS,
} from '../data/portfolioData';

test('contact validation rejects invalid inputs and flags honeypot bots', () => {
  const empty = validateContactForm({ name: 'A', email: 'bad', message: 'short' });
  assert.equal(empty.valid, false);
  assert.equal(empty.isSpam, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const bot = validateContactForm({
    name: 'Valid Name',
    email: 'bot@example.com',
    message: 'Hello there, legitimate message.',
    companyWebsite: 'https://spam.example',
  });
  assert.equal(bot.valid, false);
  assert.equal(bot.isSpam, true);

  const ok = validateContactForm({
    name: 'Jane Doe',
    email: 'jane@example.com',
    message: 'Would love to connect about internships.',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.isSpam, false);
  assert.deepEqual(ok.errors, {});
});

test('buildMailtoHref encodes spaces cleanly with %20', () => {
  const href = buildMailtoHref('patrick.scallon7@gmail.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    message: 'Hello Patrick, checking in!',
  });
  assert.ok(href.startsWith('mailto:patrick.scallon7@gmail.com?'));
  assert.ok(href.includes('Jane%20Doe'));
  assert.ok(!href.includes('+'));
});

test('timeline wrapping and parallax clamping behave correctly', () => {
  assert.equal(wrapTimelineIndex(0, -1, 6), 5);
  assert.equal(wrapTimelineIndex(5, 1, 6), 0);
  assert.equal(wrapTimelineIndex(2, 1, 6), 3);

  assert.equal(clampParallaxOffset(0, 0.12, 42), 0);
  assert.equal(clampParallaxOffset(100, 0.12, 42), 12);
  assert.equal(clampParallaxOffset(1000, 0.12, 42), 42);
  assert.equal(clampParallaxOffset(1000, -0.06, 24), -24);
});

test('router resolves all 9 top-level routes, 2 case studies, redirects, and fallback', () => {
  const valid = [
    '/',
    '/about',
    '/experience',
    '/projects',
    '/projects/math-compass',
    '/projects/daybook',
    '/research',
    '/research/music',
    '/research/ralph-lauren',
    '/education',
    '/interests',
    '/library',
    '/contact',
  ];
  for (const route of valid) {
    assert.deepEqual(resolveRoute(route), { path: route, redirected: false });
  }
  assert.deepEqual(resolveRoute('/about/'), { path: '/about', redirected: false });
  assert.deepEqual(resolveRoute('/career'), { path: '/experience', redirected: true });
  assert.deepEqual(resolveRoute('/nonexistent-path'), { path: '/', redirected: true });
  assert.equal(isProjectsActive('/projects'), true);
  assert.equal(isProjectsActive('/projects/math-compass'), true);
  assert.equal(isProjectsActive('/projects/daybook'), true);
  assert.equal(isProjectsActive('/about'), false);
  assert.equal(isResearchActive('/research'), true);
  assert.equal(isResearchActive('/research/music'), true);
  assert.equal(isResearchActive('/research/ralph-lauren'), true);
  assert.equal(isResearchActive('/about'), false);
});

test('research & skill filters work accurately with zero fabricated Published Work', () => {
  const counts = countByType(RESEARCH_ITEMS);
  assert.equal(counts['Published Work'] ?? 0, 0);
  assert.equal(filterResearchItems(RESEARCH_ITEMS, 'All', 'Published Work').length, 0);
  assert.ok(filterResearchItems(RESEARCH_ITEMS, 'Real Estate', 'All').length >= 1);

  const langSkills = filterSkills(SKILLS_MATRIX, 'Languages');
  assert.ok(langSkills.some((s) => s.name === 'Spanish' && s.level === 'Introductory'));
});

test('strict content & asset integrity checks', () => {
  // Exact name, LinkedIn, Instagram, and certifications
  assert.equal(PROFILE.fullName, 'Patrick Scallon');
  assert.equal(PROFILE.linkedIn, 'https://www.linkedin.com/in/patrick-scallon-303199440');
  assert.equal(PROFILE.instagram, 'https://www.instagram.com/patrickwscallon/');
  assert.equal(CERTIFICATIONS.length, 8);
  const certIds = CERTIFICATIONS.map((c) => c.credentialId).sort();
  assert.deepEqual(certIds, [
    '0178c37718dbf2dbe33f44c022ad06e9',
    '23a3f1a09da13da345da6d58fc14de70',
    '3AWD44P0QX96',
    'FOT9CGF0VTC9',
    'a4552f55bcf5fbb412a4f82383f9bd76',
    'c4ba2ef1d10eb1f247cfb7ad4180221f',
    'e979f27e72d75d89aff36fddecf4f98f',
    'fc6454c287c3b3faaf49ee6a03fdb82e',
  ]);
  for (const cert of CERTIFICATIONS) {
    const certPath = path.resolve(process.cwd(), 'public', cert.pdfUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(certPath) && fs.statSync(certPath).size > 10000, `Missing cert PDF: ${cert.pdfUrl}`);
  }

  // Claude Academy: 8 courses, 75 lessons, 14h 15m (855 min) est., 6 badges + 2 unbadged
  assert.equal(CLAUDE_ACADEMY_SUMMARY.totalCourses, 8);
  assert.equal(CLAUDE_ACADEMY_SUMMARY.totalLessons, 75);
  assert.equal(CLAUDE_ACADEMY_SUMMARY.totalBadges, 6);
  assert.equal(CLAUDE_ACADEMY_COURSES.length, 8);
  assert.equal(
    CLAUDE_ACADEMY_COURSES.reduce((sum, c) => sum + c.durationMinutes, 0),
    855
  );
  const badged = CLAUDE_ACADEMY_COURSES.filter((c) => c.hasBadge);
  const unbadged = CLAUDE_ACADEMY_COURSES.filter((c) => !c.hasBadge);
  assert.equal(badged.length, 6);
  assert.equal(unbadged.length, 2);
  for (const course of badged) {
    assert.ok(course.badgePdfUrl && course.verifyUrl && course.completedDate);
    assert.ok(course.verifyUrl.startsWith('https://academy.claude.com/verify/'));
    const p = path.resolve(process.cwd(), 'public', course.badgePdfUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 10000, `Missing badge PDF: ${course.badgePdfUrl}`);
  }
  for (const course of unbadged) {
    assert.equal(course.badgePdfUrl, undefined);
    assert.equal(course.verifyUrl, undefined);
  }

  // New charcoal studio portrait & childhood Chef Patrick photo exist
  assert.equal(
    PROFILE.portraitSrc,
    '/assets/aistudio/D1DCB5B7-D298-4B39-83AE-DF02A3A24525_e7f0938b.jpg'
  );
  const portraitPath = path.resolve(process.cwd(), 'public', PROFILE.portraitSrc.replace(/^\//, ''));
  assert.ok(fs.existsSync(portraitPath) && fs.statSync(portraitPath).size > 15000, 'Missing charcoal portrait');
  const chefPhotoPath = path.resolve(
    process.cwd(),
    'public',
    PROFILE.childhoodChefSrc.replace(/^\//, '')
  );
  assert.ok(fs.existsSync(chefPhotoPath) && fs.statSync(chefPhotoPath).size > 10000, 'Missing childhood Chef Patrick photo');

  // Authentic interest photography & composer portraits exist
  for (const media of Object.values(INTEREST_MEDIA)) {
    const mp = path.resolve(process.cwd(), 'public', media.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(mp) && fs.statSync(mp).size > 15000, `Missing interest photo: ${media.src}`);
  }
  assert.equal(NEWPORT_TRIP_PHOTOS.length, 3);
  for (const photo of NEWPORT_TRIP_PHOTOS) {
    const np = path.resolve(process.cwd(), 'public', photo.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(np) && fs.statSync(np).size > 15000, `Missing Newport trip photo: ${photo.src}`);
  }
  assert.equal(JAPAN_TRIP_PHOTOS.length, 3);
  for (const photo of JAPAN_TRIP_PHOTOS) {
    const jp = path.resolve(process.cwd(), 'public', photo.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(jp) && fs.statSync(jp).size > 15000, `Missing Japan trip photo: ${photo.src}`);
  }
  for (const piece of CLASSICAL_REPERTOIRE) {
    const cp = path.resolve(process.cwd(), 'public', piece.portraitSrc.replace(/^\//, ''));
    assert.ok(fs.existsSync(cp) && fs.statSync(cp).size > 15000, `Missing composer portrait: ${piece.portraitSrc}`);
  }

  // Both original working papers exist with real PDFs, exact dates & Spotify playlist URL
  assert.equal(RESEARCH_INTERESTS_COUNT, 17);
  assert.equal(WORKING_PAPERS.music.date, 'September 20, 2026');
  assert.equal(
    WORKING_PAPERS.music.pdfUrl,
    '/assets/aistudio/No_Music_Is_Inferior_Taste__Difference__and_Belonging_in_Music__3___1__9dba99f6.pdf'
  );
  assert.equal(WORKING_PAPERS['ralph-lauren'].date, 'December 29, 2026');
  const musicPaper = RESEARCH_ITEMS.find((r) => r.dedicatedPageRoute === '/research/music');
  const ralphPaper = RESEARCH_ITEMS.find((r) => r.dedicatedPageRoute === '/research/ralph-lauren');
  assert.ok(musicPaper && musicPaper.type === 'Research Paper', 'Music working paper must exist');
  assert.ok(ralphPaper && ralphPaper.type === 'Research Paper', 'Ralph Lauren working paper must exist');
  assert.equal(
    WORKING_PAPERS.music.playlistWebUrl,
    'https://open.spotify.com/playlist/79umGhuJV7tIlBhzvdkQVw'
  );
  for (const wp of Object.values(WORKING_PAPERS)) {
    const wpPath = path.resolve(process.cwd(), 'public', wp.pdfUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(wpPath) && fs.statSync(wpPath).size > 10000, `Missing working paper PDF: ${wp.pdfUrl}`);
  }

  // Exact classical repertoire pieces
  const works = CLASSICAL_REPERTOIRE.map((c) => c.work).join(' | ');
  assert.ok(works.includes('Requiem in D minor, K. 626'));
  assert.ok(works.includes('Brook Green Suite, H. 190'));
  assert.ok(works.includes('Cello Suite No. 1 in G Major, BWV 1007: Prelude'));

  // Authentic published book covers exist
  for (const coverFile of [
    'public/assets/books/psychology-of-money.jpg',
    'public/assets/books/black-swan.jpg',
    'public/assets/books/courage-to-be-disliked.jpg',
  ]) {
    const p = path.resolve(process.cwd(), coverFile);
    assert.ok(fs.existsSync(p) && fs.statSync(p).size > 10000, `Missing book cover: ${coverFile}`);
  }

  // Real Math Compass & Daybook screenshots exist
  const livePng = path.resolve(process.cwd(), 'public/assets/math-compass-live.png');
  const lessonsPng = path.resolve(process.cwd(), 'public/assets/math-compass-lessons.png');
  const daybookPng = path.resolve(process.cwd(), 'public/assets/daybook-live.png');
  assert.ok(fs.existsSync(livePng) && fs.statSync(livePng).size > 10000);
  assert.ok(fs.existsSync(lessonsPng) && fs.statSync(lessonsPng).size > 10000);
  assert.ok(fs.existsSync(daybookPng) && fs.statSync(daybookPng).size > 10000);

  // Separate valid embedded-font %PDF-1.x files generated
  const resumePdfPath = path.resolve(process.cwd(), 'public/assets/Patrick-Scallon-Resume.pdf');
  const portfolioPdfPath = path.resolve(
    process.cwd(),
    'public/assets/Patrick-Scallon-Portfolio.pdf'
  );
  const resumeBuf = fs.readFileSync(resumePdfPath);
  const portfolioBuf = fs.readFileSync(portfolioPdfPath);

  assert.ok(resumeBuf.subarray(0, 8).toString('latin1').startsWith('%PDF-1.'));
  assert.ok(portfolioBuf.subarray(0, 8).toString('latin1').startsWith('%PDF-1.'));
  assert.ok(resumeBuf.length > 25000, 'Resume PDF should contain embedded fonts');
  assert.ok(portfolioBuf.length > 25000, 'Portfolio PDF should contain embedded fonts');
  assert.equal(resumeBuf.equals(portfolioBuf), false, 'PDFs must be distinct documents');

  // Verify embedded font names are present (not unembedded Base-14 Type1)
  const resumeRaw = resumeBuf.toString('latin1');
  const portfolioRaw = portfolioBuf.toString('latin1');
  assert.ok(resumeRaw.includes('/FontName'), 'Resume PDF must embed fonts');
  assert.ok(portfolioRaw.includes('/FontName'), 'Portfolio PDF must embed fonts');

  // Verify zero Daybreak, old preview link, international business, degree/grade terms, GPA, unconfirmed dates, and green design tokens
  const walk = (dir: string, out: string[] = []): string[] => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p, out);
      else if (/\.(ts|tsx|css)$/.test(entry.name) && !entry.name.endsWith('.test.ts')) out.push(p);
    }
    return out;
  };
  const pdfScript = path.resolve(process.cwd(), 'scripts/generate-pdfs.ts');
  const pdfScriptContent = fs.readFileSync(pdfScript, 'utf8');
  assert.equal(/\bGPA\b/i.test(pdfScriptContent.replace(/Strictly omits unconfirmed graduation dates, GPA/gi, '')), false, 'PDF script must not output GPA');
  assert.equal(/Class of \d{4}/i.test(pdfScriptContent), false, 'PDF script must not contain unconfirmed grad year');
  assert.equal(/Expected \d{4}/i.test(pdfScriptContent), false, 'PDF script must not contain unconfirmed grad date');
  assert.equal(/The Psychology of Money/.test(pdfScriptContent), true, 'PDF script must include favorite books');

  const filesToCheck = [
    ...walk(path.resolve(process.cwd(), 'src')),
    pdfScript,
    path.resolve(process.cwd(), 'index.html'),
    path.resolve(process.cwd(), 'metadata.json'),
  ];
  for (const file of filesToCheck) {
    const content = fs.readFileSync(file, 'utf8');
    assert.equal(/Patrick\s+W\.?/i.test(content), false, `Found middle initial W. in ${file}`);
    assert.equal(/Patrick-W-Scallon/i.test(content), false, `Found old filename Patrick-W-Scallon in ${file}`);
    assert.equal(/linkedin\.com\/in\/patrick-scallon(?!-303199440)/i.test(content), false, `Found old LinkedIn URL in ${file}`);
    assert.equal(/daybreak/i.test(content), false, `Found Daybreak in ${file}`);
    assert.equal(/cloudybonus7/i.test(content), false, `Found old preview URL in ${file}`);
    assert.equal(/public earlier build/i.test(content), false, `Found Public earlier build in ${file}`);
    assert.equal(/international business/i.test(content), false, `Found international business in ${file}`);
    assert.equal(/b\.a\.\s+in/i.test(content), false, `Found B.A. in ${file}`);
    assert.equal(/ib degree/i.test(content), false, `Found IB degree in ${file}`);
    const gradeContent = file.endsWith('InterestsPage.tsx')
      ? content.replace(/throughout my\s+freshman year/gi, '')
      : content;
    assert.equal(/\b(freshman|sophomore|junior|senior|undergraduate degree)\b/i.test(gradeContent), false, `Found grade/degree term in ${file}`);
    assert.equal(/not actual tracked study time/i.test(content), false, `Found removed Claude Academy disclaimer in ${file}`);
    assert.equal(/Date review note:/i.test(content), false, `Found removed date review note in ${file}`);
    assert.equal(/dateDiscrepancyNote/i.test(content), false, `Found dateDiscrepancyNote in ${file}`);
    assert.equal(/\brosie\b|\brose\s+ai\b|\brosies\b/i.test(content), false, `Found Rosie/Rose AI in ${file}`);
    assert.equal(/luxury\s+brand\s+strategist/i.test(content), false, `Found Luxury Brand Strategist in ${file}`);
    assert.equal(/luxury\s+brand\s+strategy/i.test(content), false, `Found Luxury Brand Strategy in ${file}`);
    assert.equal(/#0f7a53/i.test(content), false, `Found green #0f7a53 in ${file}`);
    assert.equal(/#0d9488/i.test(content), false, `Found teal #0d9488 in ${file}`);
    assert.equal(/15,\s*122,\s*83/.test(content), false, `Found green rgb in ${file}`);
  }
});
