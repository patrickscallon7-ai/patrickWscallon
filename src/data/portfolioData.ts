import type { RoutePath } from '../utils/router';
import type { SkillItem } from '../utils/portfolioLogic';

export const PROFILE = {
  fullName: 'Patrick Scallon',
  firstName: 'Patrick',
  lastName: 'Scallon',
  location: 'Scotts Hill, TN',
  coordinates: '35.5192° N',
  tagline: 'Entrepreneur · Finance & Real Estate · Software Builder',
  availability: 'Open to internships & mentorship',
  availabilityShort: 'Open to internships',
  focus: 'Finance & Real Estate',
  email: 'patrick.scallon7@gmail.com',
  phone: '731-316-5025',
  linkedIn: 'https://www.linkedin.com/in/patrick-scallon-303199440',
  instagram: 'https://www.instagram.com/patrickwscallon/',
  portraitSrc: '/assets/aistudio/D1DCB5B7-D298-4B39-83AE-DF02A3A24525_e7f0938b.jpg',
  portraitAlt:
    'Studio portrait of Patrick Scallon against a charcoal backdrop wearing a white collared shirt, burgundy polka-dot tie, and gray cable-knit zip sweater',
  portraitCaption: "Patrick Scallon · Liberty University · Chef King's Table",
  resumePdfUrl: '/assets/Patrick-Scallon-Resume.pdf',
  portfolioPdfUrl: '/assets/Patrick-Scallon-Portfolio.pdf',
  originalResumePdfUrl: '/assets/aistudio/Patrick-Scallon-Resume_22ab19de.pdf',
  childhoodChefSrc:
    '/assets/aistudio/facebook_1798621017116_7543963326575244168_1fe1bfa8.jpg',
  childhoodChefAlt:
    'Childhood photograph of Patrick Scallon wearing a white chef hat and personalized Chef Patrick apron preparing fresh vegetables',
  childhoodChefCaption: 'Where my passion for cooking and entrepreneurship began.',
} as const;

export const RESEARCH_INTERESTS_COUNT = 17;

export interface CertificationEntry {
  id: string;
  provider: 'Google' | 'Claude Academy';
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  courses: string[];
  verifyUrl: string;
  verifyLabel: string;
  pdfUrl: string;
  downloadFilename: string;
  date: string;
  credentialId: string;
}

export interface ClaudeAcademyCourse {
  id: string;
  title: string;
  provider: 'Claude Academy';
  estimatedDuration: string;
  durationMinutes: number;
  hasBadge: boolean;
  completedDate?: string;
  description: string;
  skills: string[];
  badgePdfUrl?: string;
  downloadFilename?: string;
  verifyUrl?: string;
  credentialId?: string;
}

export const CLAUDE_ACADEMY_SUMMARY = {
  totalCourses: 8,
  totalLessons: 75,
  estimatedDurationLabel: '14 hours 15 minutes',
  estimatedDurationShort: '14h 15m',
  totalBadges: 6,
  completedWithoutBadge: 2,
} as const;

export const CLAUDE_ACADEMY_COURSES: ClaudeAcademyCourse[] = [
  {
    id: 'claude-academy-ai-fluency',
    title: 'AI Fluency: Framework and Foundations',
    provider: 'Claude Academy',
    estimatedDuration: '4 hours',
    durationMinutes: 240,
    hasBadge: true,
    completedDate: 'December 29, 2026',
    description:
      'Foundational training in Anthropic’s AI Fluency framework—covering practical mental models for delegation, clear task description, discerning evaluation of model outputs, and diligent, responsible collaboration across research and software workflows.',
    skills: [
      'Delegation & task scoping',
      'Structured prompting & context framing',
      'Critical evaluation of AI outputs',
      'Responsible & diligent AI adoption',
    ],
    badgePdfUrl:
      '/assets/aistudio/claude-academy-badge-ai-fluency-framework-foundations__2__9e34a9ee.pdf',
    downloadFilename: 'Claude-Academy-AI-Fluency-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/0178c37718dbf2dbe33f44c022ad06e9',
    credentialId: '0178c37718dbf2dbe33f44c022ad06e9',
  },
  {
    id: 'claude-academy-claude-101',
    title: 'Claude 101',
    provider: 'Claude Academy',
    estimatedDuration: '1.5 hours',
    durationMinutes: 90,
    hasBadge: true,
    completedDate: 'December 30, 2026',
    description:
      'Core introduction to working productively with Claude—organizing conversations, structuring clear instructions, managing reference context, and applying Claude effectively to everyday writing, analysis, and planning.',
    skills: [
      'Effective conversation design',
      'Context & document synthesis',
      'Iterative refinement & verification',
      'Practical daily workflow integration',
    ],
    badgePdfUrl: '/assets/aistudio/claude-academy-badge-claude-101__2__5b76b830.pdf',
    downloadFilename: 'Claude-Academy-Claude-101-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/e979f27e72d75d89aff36fddecf4f98f',
    credentialId: 'e979f27e72d75d89aff36fddecf4f98f',
  },
  {
    id: 'claude-academy-claude-code-101',
    title: 'Claude Code 101',
    provider: 'Claude Academy',
    estimatedDuration: '1.5 hours',
    durationMinutes: 90,
    hasBadge: true,
    completedDate: 'December 30, 2026',
    description:
      'Hands-on orientation to agentic software development with Claude Code—exploring repository navigation, planning multi-file edits, running verification checks, and guiding code changes with clear human oversight.',
    skills: [
      'Repository navigation & scoping',
      'Collaborative planning & code review',
      'Command execution & test verification',
      'Human-in-the-loop software iteration',
    ],
    badgePdfUrl: '/assets/aistudio/claude-academy-badge-claude-code-101__2__4429b8c1.pdf',
    downloadFilename: 'Claude-Academy-Claude-Code-101-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/fc6454c287c3b3faaf49ee6a03fdb82e',
    credentialId: 'fc6454c287c3b3faaf49ee6a03fdb82e',
  },
  {
    id: 'claude-academy-human-agent-teams',
    title: 'Building Effective Human-Agent Teams (Beta)',
    provider: 'Claude Academy',
    estimatedDuration: '45 minutes',
    durationMinutes: 45,
    hasBadge: true,
    completedDate: 'December 30, 2026',
    description:
      'Explores how people and AI agents share responsibilities effectively—clarifying handoffs, decision boundaries, review checkpoints, and oversight practices that keep human judgment central.',
    skills: [
      'Role allocation between humans & agents',
      'Escalation & approval checkpoints',
      'Output review & feedback loops',
      'Trust calibration in collaborative work',
    ],
    badgePdfUrl:
      '/assets/aistudio/claude-academy-badge-building-effective-human-agent-teams__2__0579b61a.pdf',
    downloadFilename: 'Claude-Academy-Human-Agent-Teams-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/c4ba2ef1d10eb1f247cfb7ad4180221f',
    credentialId: 'c4ba2ef1d10eb1f247cfb7ad4180221f',
  },
  {
    id: 'claude-academy-claude-cowork',
    title: 'Introduction to Claude Cowork',
    provider: 'Claude Academy',
    estimatedDuration: '2.5 hours',
    durationMinutes: 150,
    hasBadge: true,
    completedDate: 'December 30, 2026',
    description:
      'Covers collaborative workspace workflows in Claude Cowork—delegating multi-step knowledge tasks, coordinating structured deliverables across files, and reviewing intermediate outputs before finalizing work.',
    skills: [
      'Multi-step task delegation',
      'Structured file & deliverable organization',
      'Collaborative review & revision cycles',
      'Operational workflow reliability',
    ],
    badgePdfUrl:
      '/assets/aistudio/claude-academy-badge-introduction-to-claude-cowork__1__13e5b11f.pdf',
    downloadFilename: 'Claude-Academy-Claude-Cowork-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/23a3f1a09da13da345da6d58fc14de70',
    credentialId: '23a3f1a09da13da345da6d58fc14de70',
  },
  {
    id: 'claude-academy-claude-tag',
    title: 'Introduction to Claude Tag',
    provider: 'Claude Academy',
    estimatedDuration: '2.5 hours',
    durationMinutes: 150,
    hasBadge: true,
    completedDate: 'December 30, 2026',
    description:
      'Introduces collaborative, contextual invocation patterns using Claude Tag—bringing focused AI assistance directly into shared discussions, team review threads, and ongoing operational coordination.',
    skills: [
      'Contextual in-thread collaboration',
      'Scoping clear tagged requests',
      'Team-visible review & synthesis',
      'Asynchronous workflow support',
    ],
    badgePdfUrl:
      '/assets/aistudio/claude-academy-badge-introduction-to-claude-tag__1__30f89bae.pdf',
    downloadFilename: 'Claude-Academy-Claude-Tag-Patrick-Scallon.pdf',
    verifyUrl: 'https://academy.claude.com/verify/a4552f55bcf5fbb412a4f82383f9bd76',
    credentialId: 'a4552f55bcf5fbb412a4f82383f9bd76',
  },
  {
    id: 'claude-academy-subagents',
    title: 'Introduction to Subagents',
    provider: 'Claude Academy',
    estimatedDuration: '30 minutes',
    durationMinutes: 30,
    hasBadge: false,
    description:
      'Completed coursework introducing specialized subagents for isolating focused subtasks, keeping primary contexts clean, and structuring delegated problem solving cleanly.',
    skills: [
      'Task decomposition into subagents',
      'Context isolation & scoping',
      'Coordinating returned summaries',
    ],
  },
  {
    id: 'claude-academy-agent-skills',
    title: 'Introduction to Agent Skills',
    provider: 'Claude Academy',
    estimatedDuration: '1 hour',
    durationMinutes: 60,
    hasBadge: false,
    description:
      'Completed coursework examining reusable agent skills—packaging instructions, workflows, and domain guidelines so assistants execute repeatable tasks consistently.',
    skills: [
      'Designing reusable instruction modules',
      'Standardizing repeatable workflows',
      'Maintaining clear task boundaries',
    ],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'google-ai-professional',
    provider: 'Google',
    eyebrow: 'Completed Professional Certificate · 8 Courses',
    title: 'Google AI Professional Certificate',
    subtitle: 'Google · Issued via Coursera · Dec 9, 2026',
    description:
      'Eight-course professional certificate covering AI Fundamentals, Brainstorming & Planning, Research & Insights, Writing & Communicating, Content Creation, Data Analysis, App Building, and App Deployment—demonstrated through 20+ portfolio artifacts and custom AI solutions.',
    courses: [
      'AI Fundamentals',
      'AI for Brainstorming and Planning',
      'AI for Research and Insights',
      'AI for Writing and Communicating',
      'AI for Content Creation',
      'AI for Data Analysis',
      'AI for App Building',
      'AI for App Deployment',
    ],
    verifyUrl: 'https://coursera.org/verify/professional-cert/FOT9CGF0VTC9',
    verifyLabel: 'Verify on Coursera',
    pdfUrl: '/assets/aistudio/Coursera_FOT9CGF0VTC9_118a1e0b.pdf',
    downloadFilename: 'Google-AI-Professional-Certificate-Patrick-Scallon.pdf',
    date: 'Dec 9, 2026',
    credentialId: 'FOT9CGF0VTC9',
  },
  {
    id: 'google-ai-essentials',
    provider: 'Google',
    eyebrow: 'Completed Specialization Certificate · 5 Courses',
    title: 'Google AI Essentials',
    subtitle: 'Google · Issued via Coursera · Nov 29, 2026',
    description:
      'Five-course specialization developed by Google featuring hands-on practice in foundational AI fluency, maximizing productivity with AI tools, effective prompting, responsible AI use, and staying current as AI evolves.',
    courses: [
      'Introduction to AI',
      'Maximize Productivity With AI Tools',
      'Discover the Art of Prompting',
      'Use AI Responsibly',
      'Stay Ahead of the AI Curve',
    ],
    verifyUrl: 'https://coursera.org/verify/specialization/3AWD44P0QX96',
    verifyLabel: 'Verify on Coursera',
    pdfUrl: '/assets/aistudio/Coursera_3AWD44P0QX96_b27a7b6d.pdf',
    downloadFilename: 'Google-AI-Essentials-Patrick-Scallon.pdf',
    date: 'Nov 29, 2026',
    credentialId: '3AWD44P0QX96',
  },
  {
    id: 'claude-academy-ai-fluency',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — AI Fluency: Framework & Foundations',
    subtitle: 'Claude Academy · Issued Dec 29, 2026 · Estimated duration: 4 hours',
    description:
      'Foundational credential completing Claude Academy’s AI Fluency framework—covering practical delegation, structured collaboration, discernment when evaluating outputs, and responsible AI adoption.',
    courses: [
      'Delegation & task scoping',
      'Structured prompting & context framing',
      'Critical evaluation of AI outputs',
      'Responsible & diligent AI adoption',
    ],
    verifyUrl: 'https://academy.claude.com/verify/0178c37718dbf2dbe33f44c022ad06e9',
    verifyLabel: 'Verify Badge',
    pdfUrl:
      '/assets/aistudio/claude-academy-badge-ai-fluency-framework-foundations__2__9e34a9ee.pdf',
    downloadFilename: 'Claude-Academy-AI-Fluency-Patrick-Scallon.pdf',
    date: 'Dec 29, 2026',
    credentialId: '0178c37718dbf2dbe33f44c022ad06e9',
  },
  {
    id: 'claude-academy-claude-101',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — Claude 101',
    subtitle: 'Claude Academy · Issued Dec 30, 2026 · Estimated duration: 1.5 hours',
    description:
      'Core introduction to organizing conversations, structuring clear instructions, managing reference context, and applying Claude effectively to everyday writing, analysis, and planning.',
    courses: [
      'Effective conversation design',
      'Context & document synthesis',
      'Iterative refinement & verification',
      'Practical daily workflow integration',
    ],
    verifyUrl: 'https://academy.claude.com/verify/e979f27e72d75d89aff36fddecf4f98f',
    verifyLabel: 'Verify Badge',
    pdfUrl: '/assets/aistudio/claude-academy-badge-claude-101__2__5b76b830.pdf',
    downloadFilename: 'Claude-Academy-Claude-101-Patrick-Scallon.pdf',
    date: 'Dec 30, 2026',
    credentialId: 'e979f27e72d75d89aff36fddecf4f98f',
  },
  {
    id: 'claude-academy-claude-code-101',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — Claude Code 101',
    subtitle: 'Claude Academy · Issued Dec 30, 2026 · Estimated duration: 1.5 hours',
    description:
      'Hands-on orientation to agentic software development with Claude Code—repository navigation, multi-file planning, verification checks, and human-guided iteration.',
    courses: [
      'Repository navigation & scoping',
      'Collaborative planning & code review',
      'Command execution & test verification',
      'Human-in-the-loop software iteration',
    ],
    verifyUrl: 'https://academy.claude.com/verify/fc6454c287c3b3faaf49ee6a03fdb82e',
    verifyLabel: 'Verify Badge',
    pdfUrl: '/assets/aistudio/claude-academy-badge-claude-code-101__2__4429b8c1.pdf',
    downloadFilename: 'Claude-Academy-Claude-Code-101-Patrick-Scallon.pdf',
    date: 'Dec 30, 2026',
    credentialId: 'fc6454c287c3b3faaf49ee6a03fdb82e',
  },
  {
    id: 'claude-academy-human-agent-teams',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — Building Effective Human-Agent Teams (Beta)',
    subtitle: 'Claude Academy · Issued Dec 30, 2026 · Estimated duration: 45 minutes',
    description:
      'Examines how people and AI agents share responsibility effectively—clarifying handoffs, decision boundaries, review checkpoints, and human oversight.',
    courses: [
      'Role allocation between humans & agents',
      'Escalation & approval checkpoints',
      'Output review & feedback loops',
      'Trust calibration in collaborative work',
    ],
    verifyUrl: 'https://academy.claude.com/verify/c4ba2ef1d10eb1f247cfb7ad4180221f',
    verifyLabel: 'Verify Badge',
    pdfUrl:
      '/assets/aistudio/claude-academy-badge-building-effective-human-agent-teams__2__0579b61a.pdf',
    downloadFilename: 'Claude-Academy-Human-Agent-Teams-Patrick-Scallon.pdf',
    date: 'Dec 30, 2026',
    credentialId: 'c4ba2ef1d10eb1f247cfb7ad4180221f',
  },
  {
    id: 'claude-academy-claude-cowork',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — Introduction to Claude Cowork',
    subtitle: 'Claude Academy · Issued Dec 30, 2026 · Estimated duration: 2.5 hours',
    description:
      'Covers collaborative workspace workflows in Claude Cowork—delegating multi-step tasks, organizing structured deliverables, and reviewing intermediate outputs.',
    courses: [
      'Multi-step task delegation',
      'Structured file & deliverable organization',
      'Collaborative review & revision cycles',
      'Operational workflow reliability',
    ],
    verifyUrl: 'https://academy.claude.com/verify/23a3f1a09da13da345da6d58fc14de70',
    verifyLabel: 'Verify Badge',
    pdfUrl:
      '/assets/aistudio/claude-academy-badge-introduction-to-claude-cowork__1__13e5b11f.pdf',
    downloadFilename: 'Claude-Academy-Claude-Cowork-Patrick-Scallon.pdf',
    date: 'Dec 30, 2026',
    credentialId: '23a3f1a09da13da345da6d58fc14de70',
  },
  {
    id: 'claude-academy-claude-tag',
    provider: 'Claude Academy',
    eyebrow: 'Completed Course Badge · Claude Academy',
    title: 'Claude Academy — Introduction to Claude Tag',
    subtitle: 'Claude Academy · Issued Dec 30, 2026 · Estimated duration: 2.5 hours',
    description:
      'Introduces contextual invocation patterns using Claude Tag—bringing focused AI assistance directly into shared discussions, review threads, and ongoing coordination.',
    courses: [
      'Contextual in-thread collaboration',
      'Scoping clear tagged requests',
      'Team-visible review & synthesis',
      'Asynchronous workflow support',
    ],
    verifyUrl: 'https://academy.claude.com/verify/a4552f55bcf5fbb412a4f82383f9bd76',
    verifyLabel: 'Verify Badge',
    pdfUrl:
      '/assets/aistudio/claude-academy-badge-introduction-to-claude-tag__1__30f89bae.pdf',
    downloadFilename: 'Claude-Academy-Claude-Tag-Patrick-Scallon.pdf',
    date: 'Dec 30, 2026',
    credentialId: 'a4552f55bcf5fbb412a4f82383f9bd76',
  },
];

export const KEY_METRICS = [
  { value: '6+ yrs', label: "Chef King's Table", detail: 'Operating since May 2020' },
  { value: '2', label: 'Independent retail stores', detail: 'Stocking Cowboy Candy' },
  { value: 'Youngest', label: 'TSU New Farmer Academy', detail: 'Program graduate' },
  { value: 'Level I', label: 'Project Destined CRE', detail: 'Fundamentals completed' },
] as const;

export const TERM_SHEET_ROWS = [
  { label: 'Objective', value: 'Finance, real estate, and private equity internships & mentorship' },
  { label: 'Venture Track', value: "Founder & Operator, Chef King's Table (May 2020 – Present; 2 independent retail stores)" },
  { label: 'Education', value: 'Currently studying at Liberty University' },
  { label: 'Training', value: 'Project Destined — Commercial Real Estate Fundamentals Level I (Completed Industry Training, not an internship · Dec 2026); TSU New Farmer Academy Graduate' },
  { label: 'Certifications', value: 'Google AI Professional Certificate (Dec 9, 2026 · 8 courses); Google AI Essentials (Nov 29, 2026 · 5 courses); Claude Academy (8 courses, 75 lessons, Estimated duration: 14 hours 15 minutes, 6 completion badges)' },
  { label: 'Featured Builds', value: 'Math Compass (AI-assisted math learning studio) & Daybook (integrated personal productivity workspace)' },
  { label: 'Community Impact', value: 'Adaptive Recreation Program Assistant, Nashville Parks & Recreation (May–Aug 2025); plus ~3 yrs informal disability support' },
  { label: 'Languages & Skills', value: 'Property evaluation, NOI fundamentals, market research, retail operations, React/TypeScript, introductory Spanish' },
] as const;

export interface TimelineMilestone {
  id: string;
  orgLabel: string;
  dateLabel: string;
  period: string;
  category: string;
  role: string;
  title: string;
  summary: string;
  highlights: string[];
  x: number; // SVG coordinate inside viewBox 0 0 1160 360
  y: number;
}

export const CAREER_MILESTONES: TimelineMilestone[] = [
  {
    id: 'ckt-2020',
    orgLabel: "Chef King's Table",
    dateLabel: 'May 2020',
    period: 'May 2020 – Present',
    category: 'Entrepreneurship',
    role: 'Founder & Operator',
    title: "Chef King's Table",
    summary:
      'Launched a specialty value-added food venture in Scotts Hill, Tennessee, cultivating jalapeños at home and turning them into Cowboy Candy and specialty caramel sauce.',
    highlights: [
      'End-to-end agricultural cultivation, harvesting, and quality control',
      'Built packaging, pricing, branding, and direct farmers-market sales',
      'Negotiated commercial placement into two independent local retail stores',
    ],
    x: 105,
    y: 280,
  },
  {
    id: 'support',
    orgLabel: 'Informal Support',
    dateLabel: '~3 Yrs Prior',
    period: 'Approx. 3 Years (Informal)',
    category: 'Community Service',
    role: 'Disability Support',
    title: 'Informal Disability Support',
    summary:
      'Provided approximately three years of informal support for individuals with developmental disabilities prior to formal seasonal municipal employment.',
    highlights: [
      'Clearly distinguished from formal paid employment dates on record',
      'Built patience, adaptive communication, and calm conflict resolution',
      'Laid the empathy foundation later formalized in adaptive recreation',
    ],
    x: 295,
    y: 238,
  },
  {
    id: 'tsu',
    orgLabel: 'TSU Academy',
    dateLabel: 'Completed',
    period: 'Agricultural Business Training',
    category: 'Program Graduate',
    role: 'New Farmer Academy Graduate',
    title: 'Tennessee State University New Farmer Academy',
    summary:
      'Completed Tennessee State University’s New Farmer Academy, becoming the youngest participant to graduate from the program.',
    highlights: [
      'Formalized agricultural production and small-farm business planning',
      'Applied curriculum directly into Chef King’s Table supply and QC',
      'Strengthened discipline in unit economics and seasonal scheduling',
    ],
    x: 485,
    y: 194,
  },
  {
    id: 'nashville-2025',
    orgLabel: 'Nashville Parks',
    dateLabel: 'May–Aug 2025',
    period: 'May 2025 – August 2025',
    category: 'Formal Employment',
    role: 'Adaptive Recreation Program Assistant',
    title: 'Nashville Parks and Recreation',
    summary:
      'Served as Adaptive Recreation Program Assistant in Nashville, TN, supporting adults with developmental disabilities across aquatic and community programming.',
    highlights: [
      'Taught rules, demonstrated activities, and adapted hands-on assistance',
      'Supervised pool and community environments with safety and inclusion first',
      'Resolved interpersonal conflicts calmly and encouraged full participation',
    ],
    x: 675,
    y: 148,
  },
  {
    id: 'project-destined',
    orgLabel: 'Project Destined',
    dateLabel: 'Dec 2026',
    period: 'Completed December 2026',
    category: 'Industry Training',
    role: 'CRE Fundamentals · Level I',
    title: 'Project Destined — Commercial Real Estate',
    summary:
      'Completed Project Destined’s Commercial Real Estate Fundamentals Level I industry training (not an internship), focusing on commercial property evaluation and NOI fundamentals.',
    highlights: [
      'Evaluated commercial property characteristics and submarket demand',
      'Practiced revenue, operating expense, and NOI analysis fundamentals',
      'Only Level I is claimed as completed',
    ],
    x: 865,
    y: 102,
  },
  {
    id: 'tech-ai-2026',
    orgLabel: 'Tech, AI & Liberty',
    dateLabel: '2026–Present',
    period: '2026 – Present',
    category: 'Software, AI & Study',
    role: 'Builder & Student',
    title: 'Liberty University, Software Builds & AI Credentials',
    summary:
      'Continuing studies at Liberty University while building Math Compass and Daybook and completing Google AI Professional Certificate, Google AI Essentials, and eight Claude Academy courses (6 badges).',
    highlights: [
      'Math Compass (10 tracks, 50 lessons) & Daybook (productivity workspace)',
      'Google AI Professional (Dec 9), Google AI Essentials (Nov 29), Claude Academy (8 courses, 6 badges)',
      'Two working papers completed on music culture and Ralph Lauren strategy',
    ],
    x: 1055,
    y: 56,
  },
];

export const CKT_PROGRESSION = [
  {
    step: '01',
    title: 'Agricultural Production',
    detail: 'Growing, tending, and harvesting homegrown jalapeños with hands-on attention to crop timing and yield quality.',
  },
  {
    step: '02',
    title: 'Product Development & QC',
    detail: 'Refining Cowboy Candy and specialty caramel sauce batches for consistent texture, shelf presentation, and quality control.',
  },
  {
    step: '03',
    title: 'Brand, Pricing & Direct Sales',
    detail: 'Designing packaging, setting unit pricing, managing marketing, and building customer relationships at farmers markets.',
  },
  {
    step: '04',
    title: 'Commercial Retail Placement',
    detail: 'Directly contacting independent retailers, negotiating placement, and stocking Cowboy Candy in two local stores.',
  },
] as const;

export const PROJECT_DESTINED_SKILLS = [
  {
    title: 'Commercial Property Analysis',
    detail: 'Evaluating asset types, physical characteristics, occupancy context, and location drivers.',
  },
  {
    title: 'Operating Income & Expenses',
    detail: 'Understanding revenue streams, operating expenses, and Net Operating Income (NOI) fundamentals.',
  },
  {
    title: 'Investment Evaluation',
    detail: 'Connecting property performance to disciplined underwriting assumptions and risk awareness.',
  },
  {
    title: 'Market Research',
    detail: 'Examining submarket demand drivers, comparable positioning, and local economic fundamentals.',
  },
] as const;

export const MATH_COMPASS_TRACKS = [
  { num: '01', name: 'Number sense', lessons: '5 lessons' },
  { num: '02', name: 'Fractions, decimals & percentages', lessons: '5 lessons' },
  { num: '03', name: 'Pre-algebra, ratios & proportions', lessons: '5 lessons' },
  { num: '04', name: 'Algebra I', lessons: '5 lessons' },
  { num: '05', name: 'Geometry', lessons: '5 lessons' },
  { num: '06', name: 'Algebra II', lessons: '5 lessons' },
  { num: '07', name: 'Trigonometry & precalculus', lessons: '5 lessons' },
  { num: '08', name: 'Probability & statistics', lessons: '5 lessons' },
  { num: '09', name: 'Calculus', lessons: '5 lessons' },
  { num: '10', name: 'Linear algebra & discrete mathematics', lessons: '5 lessons' },
] as const;

export const DAYBOOK_MODULES = [
  {
    num: '01',
    title: 'Today dashboard',
    detail: 'Date, time, timezone, daily progress ring, three priorities, daily briefing, tasks and deadlines, habits, schedule, conflict detection, and configurable summary cards for fitness, skincare, hydration, content, and custom trackers.',
  },
  {
    num: '02',
    title: 'Intelligent Personal Assistant',
    detail: 'Contextual chat grounded in relevant workspace data, voice input and playback, text or spoken responses, image uploads, optional web search, quick actions, and Planner proposals requiring explicit user approval. Share to AI prepares context for another assistant.',
  },
  {
    num: '03',
    title: 'Focus Command Center',
    detail: 'Customizable applications tracker, learning hub, focus timer, study log, and personal goals tailored to individual routines rather than rigid presets.',
  },
  {
    num: '04',
    title: 'Calendar',
    detail: 'Day, week, and month scheduling with conflict detection, optional Google Calendar integration, and timezone and rest-day preferences.',
  },
  {
    num: '05',
    title: 'Life Hub',
    detail: 'Personal finance and savings goals, networking contacts, follow-up reminders, and a private document reference vault.',
  },
  {
    num: '06',
    title: 'Content Planner',
    detail: 'Individual video and post ideas, filming dates, editing pipeline, publication calendar, checklists, social accounts, and publishing goals.',
  },
  {
    num: '07',
    title: 'Health & routines',
    detail: 'Customizable morning and evening skincare, workout splits, exercise history, recovery days, and hydration tracking.',
  },
  {
    num: '08',
    title: 'Progress & review',
    detail: 'Weekly progress charts, habit tracking, reflection prompts, and AI-assisted weekly summaries.',
  },
  {
    num: '09',
    title: 'Quick Capture',
    detail: 'Type or dictate ideas and let AI organize them cleanly as tasks, events, expenses, contacts, learning items, applications, or notes.',
  },
  {
    num: '10',
    title: 'Accounts & customization',
    detail: 'Personalized onboarding, user profile, preferences, configurable dashboard, light and dark themes, modular navigation, private user workspaces, Firebase Auth, and cloud synchronization.',
  },
] as const;

export const PROJECTS = {
  mathCompass: {
    slug: '/projects/math-compass' as RoutePath,
    title: 'Math Compass',
    category: 'AI-assisted educational technology · Mathematics learning & accessibility',
    liveUrl: 'https://math-compass-d3sokufxx-patrick-bef5.vercel.app/',
    shortDesc:
      'Built from moving frequently as a Gold Star child, Math Compass diagnoses missing math foundations and guides learners through 10 tracks and 50 lessons at their own pace.',
    guidingQuestion: 'How can a student find the exact math concept they missed without feeling labeled or rushed?',
    storyParagraphs: [
      'Growing up as a Gold Star child in a military family, I experienced firsthand how frequent moves and changes in educational environments could create gaps in my learning. Mathematics was one of the subjects where those gaps became especially noticeable.',
      'I created Math Compass because I wanted to build an educational platform that allows students to learn at their own pace, regardless of where they live, their educational background or their previous experience with mathematics. My goal is to help students build confidence, strengthen their foundations and progress through mathematics without feeling left behind.',
    ],
  },
  daybook: {
    slug: '/projects/daybook' as RoutePath,
    title: 'Daybook',
    category: 'AI-powered personal productivity · Mobile-first workspace',
    tagline: 'An integrated personal productivity workspace with an intelligent AI assistant.',
    liveUrl: 'https://ais-pre-gwzekvi6ztkfvs35a3rewt-588602026243.us-west1.run.app/',
    shortDesc:
      'An integrated personal productivity workspace with an intelligent AI assistant—uniting schedules, focus goals, routines, applications, and finance notes in one calm dashboard.',
    guidingQuestion: 'What happens when everyday schedules, study goals, and routines live in one calm workspace instead of ten disconnected apps?',
    storyParagraphs: [
      'I created Daybook because I felt I was falling behind with my personal schedule. I wanted to become more disciplined about fitness, skincare, personal care and waking up at a consistent time, even during summer when my daily routine was less structured.',
      'Rather than relying on several separate applications, I wanted to create one space where I could organize my responsibilities, build healthier habits and remain accountable to my goals. Daybook grew from that personal need into a platform designed to help others create routines that work for their own lives.',
    ],
  },
} as const;

export interface WorkingPaperDetail {
  key: 'music' | 'ralph-lauren';
  route: RoutePath;
  title: string;
  author: string;
  date: string;
  category: string;
  statusNote: string;
  pdfUrl: string;
  downloadFilename: string;
  pageCount: string;
  summary: string;
  highlights: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
  playlistWebUrl?: string;
  playlistAppUri?: string;
  playlistLabel?: string;
  limitationsNote: string;
  journalVolume?: string;
  journalTag?: string;
}

export const WORKING_PAPERS: Record<'music' | 'ralph-lauren', WorkingPaperDetail> = {
  music: {
    key: 'music',
    route: '/research/music',
    title: 'No Music Is Inferior: Taste, Difference, and Belonging in Music',
    author: 'Patrick Scallon',
    date: 'September 20, 2026',
    category: 'Psychology, Culture and Music',
    journalVolume: 'Working Paper Series · No. 01',
    journalTag: 'Cultural Inquiry & Psychology',
    statusNote: 'Working Paper · Not peer-reviewed or externally published',
    pdfUrl:
      '/assets/aistudio/No_Music_Is_Inferior_Taste__Difference__and_Belonging_in_Music__3___1__9dba99f6.pdf',
    downloadFilename: 'No-Music-Is-Inferior-Patrick-Scallon.pdf',
    pageCount: '7 pages',
    summary:
      'This paper explores musical taste, identity, and social belonging through academic literature and a personal collection of more than 1,200 songs shared through Instagram Notes over three months. It explicitly acknowledges the limitations of the collection as research evidence.',
    highlights: [
      { label: 'Collection Size', value: '1,200+ songs' },
      { label: 'Collection Window', value: 'Aug 7 – Nov 20, 2026 (in PDF)' },
      { label: 'Key Literature', value: 'Rentfrow & Gosling, Bourdieu, Mehr et al., Lonsdale & North' },
      { label: 'Format', value: 'Original Working Paper · 7 Pages' },
    ],
    sections: [
      {
        heading: 'Core Premise',
        body: 'No genre or style of music is objectively inferior to another. Drawing on Bourdieu’s Distinction, Rentfrow and Gosling’s personality-preference framework, Lonsdale and North’s uses-and-gratifications findings, and Mehr et al.’s cross-cultural song research, the paper argues that genre hierarchies usually reflect social signaling rather than inherent worth.',
      },
      {
        heading: 'The Playlist as Snapshot Evidence',
        body: 'Over three months, songs shared on Instagram Notes by friends and followed accounts were archived into a Spotify playlist titled “Instagram note’s songs” containing more than 1,200 tracks—capturing everyday, unprompted choices across genres side by side without ranking them against one standard.',
      },
      {
        heading: 'Taste as a Diversified Portfolio',
        body: 'The paper bridges cultural analysis with a financial analogy: concentrating solely on one genre narrows exposure, while listening across classical, pop, and unfamiliar styles builds a broader, more resilient appreciation of music.',
      },
    ],
    playlistWebUrl: 'https://open.spotify.com/playlist/79umGhuJV7tIlBhzvdkQVw',
    playlistAppUri: 'spotify:playlist:79umGhuJV7tIlBhzvdkQVw',
    playlistLabel: 'Listen to the Research Playlist',
    limitationsNote:
      'This playlist is not a random sample. It reflects Patrick Scallon’s personal network and social circle, records that a song was shared rather than how strongly each listener values it, and serves as an illustrative snapshot rather than proof. This is an independent working paper—not peer-reviewed or externally published.',
  },
  'ralph-lauren': {
    key: 'ralph-lauren',
    route: '/research/ralph-lauren',
    title: 'Ralph Lauren: History, Family, Leadership and Counterfeits',
    author: 'Patrick Scallon',
    date: 'December 29, 2026',
    category: 'Business, Finance and Brand Strategy',
    journalVolume: 'Working Paper Series · No. 02',
    journalTag: 'Business History & Governance',
    statusNote: 'Working Paper · Not peer-reviewed or externally published',
    pdfUrl:
      '/assets/aistudio/History_of_Ralph_Lauren__Herm_s_and_Louis_Vuitton_799b3b12.pdf',
    downloadFilename: 'Ralph-Lauren-History-Family-Leadership-Counterfeits-Patrick-Scallon.pdf',
    pageCount: '7 pages',
    summary:
      'This working paper examines Ralph Lauren’s development from a 1967 necktie line to a global public luxury lifestyle company, analyzing its corporate leadership, dual-class family ownership, financial performance, intellectual property disputes, and counterfeit protection.',
    highlights: [
      { label: 'FY 2025 Revenue', value: '$7,145.1M (constant-dollar)' },
      { label: 'Governance', value: 'Class B: ~85% votes / ~36% equity' },
      { label: 'Leadership', value: 'Ralph Lauren (Exec. Chair) & Patrice Louvet (CEO)' },
      { label: 'Format', value: 'Original Working Paper · 7 Pages' },
    ],
    sections: [
      {
        heading: 'Origin & Brand Architecture',
        body: 'Traces Ralph Lauren from his upbringing in the Bronx and launching the Polo tie line in 1967 through iconic film costuming, flagship expansion on Rodeo Drive, New Bond Street, and Madison Avenue, and multi-tier brand lines including Purple Label, Double RL, Polo Ralph Lauren, and Lauren Ralph Lauren.',
      },
      {
        heading: 'Leadership, Governance & Financial Performance',
        body: 'Reviews the public transition (1997 NYSE listing), CEO succession to Patrice Louvet in 2017, David Lauren’s leadership role, and the dual-class share structure that preserves Lauren family voting control alongside FY 2025 constant-dollar revenue of $7,145.1 million (versus $6,631.4 million reported in FY 2024) and 5.9 million new direct-to-consumer customers.',
      },
      {
        heading: 'Counterfeits & Trademark Defense',
        body: 'Examines documented anti-counterfeiting enforcement actions across Italy, China, and the United States alongside the decades-long dispute over the Polo name in South Africa (concluding in a 2025 acquisition agreement) and litigation with the United States Polo Association.',
      },
    ],
    limitationsNote:
      'As transparently noted inside the working paper, company filings and releases reflect management’s perspective, two secondary Law360 items remain unverified leads, and the exact IPO listing date and Nigeria trademark question are flagged for further verification prior to any formal submission. Not peer-reviewed or externally published.',
  },
};

export interface ResearchItem {
  id: string;
  title: string;
  type: 'Original Brief' | 'Learning Exercise' | 'Research Interest' | 'Research Paper' | 'Published Work';
  dateStatus: string;
  topics: string[];
  summary: string;
  fullText: string;
  relatedRoute?: RoutePath;
  dedicatedPageRoute?: RoutePath;
  pdfUrl?: string;
  downloadFilename?: string;
  author?: string;
}

export const RESEARCH_TOPICS = [
  'All',
  'Psychology',
  'Culture',
  'Music',
  'Business',
  'Finance',
  'Brand Strategy',
  'Real Estate',
  'Economics',
  'Market Analysis',
  'Technology',
  'Artificial Intelligence',
] as const;

export const RESEARCH_TYPES = [
  'All',
  'Research Paper',
  'Original Brief',
  'Learning Exercise',
  'Research Interest',
  'Published Work',
] as const;

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'paper-no-music-is-inferior',
    title: 'No Music Is Inferior: Taste, Difference, and Belonging in Music',
    author: 'Patrick Scallon',
    type: 'Research Paper',
    dateStatus: 'September 20, 2026 · Working Paper (Not Peer-Reviewed)',
    topics: ['Psychology', 'Culture', 'Music'],
    summary:
      'Explores musical taste, identity, and social belonging through academic literature and a collection of more than 1,200 songs shared through Instagram Notes over three months—explicitly acknowledging the collection’s limitations as research evidence.',
    fullText: WORKING_PAPERS.music.summary,
    dedicatedPageRoute: '/research/music',
    pdfUrl: WORKING_PAPERS.music.pdfUrl,
    downloadFilename: WORKING_PAPERS.music.downloadFilename,
  },
  {
    id: 'paper-ralph-lauren',
    title: 'Ralph Lauren: History, Family, Leadership and Counterfeits',
    author: 'Patrick Scallon',
    type: 'Research Paper',
    dateStatus: 'December 29, 2026 · Working Paper (Not Peer-Reviewed)',
    topics: ['Business', 'Finance', 'Brand Strategy'],
    summary:
      'Working paper examining Ralph Lauren’s development, corporate leadership, family ownership, financial performance, intellectual property, and counterfeit protection.',
    fullText: WORKING_PAPERS['ralph-lauren'].summary,
    dedicatedPageRoute: '/research/ralph-lauren',
    pdfUrl: WORKING_PAPERS['ralph-lauren'].pdfUrl,
    downloadFilename: WORKING_PAPERS['ralph-lauren'].downloadFilename,
  },
  {
    id: 'brief-ckt',
    title: "Small-Batch Value-Added Agriculture: Field Notes from Chef King's Table",
    type: 'Original Brief',
    dateStatus: 'Original Operating Brief · 2020–Present',
    topics: ['Business', 'Market Analysis', 'Economics'],
    summary:
      'Practical lessons from taking homegrown jalapeños through processing, labeling, farmers-market pricing, and placement in two independent retail stores.',
    fullText:
      "Chef King's Table began in May 2020 in Scotts Hill, Tennessee as a hands-on effort to turn homegrown jalapeños into shelf-ready specialty goods—Cowboy Candy and specialty caramel sauce.\n\nOperating across four stages revealed how small-batch margins compress when input timing, packaging consistency, and retail placement aren't coordinated early. Direct farmers-market feedback clarified pricing sensitivity before pitching independent store owners, ultimately securing retail placement in two local stores.\n\nNote: This is an internal operating brief reflecting firsthand venture experience, not an externally published academic paper.",
    relatedRoute: '/experience',
  },
  {
    id: 'brief-math-compass',
    title: 'Prerequisite Gaps in Self-Paced Mathematics Learning',
    type: 'Original Brief',
    dateStatus: 'Product Design Memo · 2026',
    topics: ['Technology', 'Artificial Intelligence'],
    summary:
      'Why frequent relocations create invisible gaps in cumulative subjects like mathematics—and how calm, no-timer diagnostic routing shaped Math Compass.',
    fullText:
      "As a Gold Star child who moved frequently, I saw firsthand how shifting between schools and pacing calendars leaves subtle prerequisite gaps in mathematics. Because algebra, trigonometry, and calculus stack directly on earlier skills, a single missed concept often turns into broad frustration.\n\nMath Compass addresses this by starting with an untimed, skip-friendly diagnostic checkup rather than a grade label. Learners map directly to specific lessons across 10 tracks (50 lessons), reinforce concepts with worked examples and 33 formulas, and review mistakes gently without streak anxiety.\n\nNote: This memo documents product design rationale only and does not claim clinical or external efficacy outcomes.",
    relatedRoute: '/projects/math-compass',
  },
  {
    id: 'exercise-noi',
    title: 'Commercial Property Income, Expenses & NOI Analysis',
    type: 'Learning Exercise',
    dateStatus: 'Project Destined Level I · December 2026',
    topics: ['Real Estate', 'Finance'],
    summary:
      'Structured framework practiced during Project Destined Commercial Real Estate Fundamentals Level I training covering gross revenue, operating expenses, and NOI fundamentals.',
    fullText:
      "Completed during Project Destined's Commercial Real Estate Fundamentals Level I training (completed industry training, not an internship).\n\nKey analytical steps practiced:\n1. Separate potential gross income from vacancy and collection adjustments.\n2. Categorize recurring operating expenses (taxes, insurance, utilities, maintenance, management).\n3. Derive Net Operating Income (NOI = Effective Gross Income - Operating Expenses) before debt service.\n4. Pair quantitative checks with local submarket research and property-level comparability.\n\nNote: This summary reflects training coursework and does not cite proprietary deal data.",
    relatedRoute: '/education',
  },
  {
    id: 'exercise-503020',
    title: 'Evaluating the 50/30/20 Allocation Framework',
    type: 'Learning Exercise',
    dateStatus: 'Personal Finance Study Note',
    topics: ['Finance', 'Economics'],
    summary:
      'A disciplined review of where the classic needs / wants / savings split works well for students and where irregular income requires buffer adjustments.',
    fullText:
      "The 50/30/20 framework allocates after-tax income across essentials (50%), discretionary spending (30%), and savings or debt reduction (20%).\n\nStrengths: Simple enough to maintain consistently and prevents lifestyle creep as earnings grow.\nLimitations: Less forgiving for seasonal workers, students, or small-business operators whose cash flows fluctuate month to month. Pairing baseline essentials with a dedicated operating buffer provides clearer liquidity discipline.\n\nNote: Educational learning exercise; not financial advice.",
  },
  {
    id: 'interest-private-assets',
    title: 'Private Assets, Infrastructure & Portfolio Diversification',
    type: 'Research Interest',
    dateStatus: 'Active Reading Interest',
    topics: ['Real Estate', 'Finance', 'Economics'],
    summary:
      'Ongoing study into how real estate, real assets, and long-horizon capital behave across interest-rate regimes compared to public equities.',
    fullText:
      "An ongoing reading interest examining cash-flow durability, inflation sensitivity, leverage discipline, and illiquidity trade-offs across commercial real estate and private infrastructure.\n\nStatus: Active personal study interest. Zero external publication claimed.",
  },
  {
    id: 'interest-cross-border',
    title: 'Global Commerce & Cross-Border Business Foundations',
    type: 'Research Interest',
    dateStatus: 'Active Reading Interest',
    topics: ['Business', 'Economics', 'Market Analysis'],
    summary:
      'Exploring how supply chains, regulatory differences, currency dynamics, and cultural fluency shape small and mid-market expansion across borders.',
    fullText:
      "An ongoing reading track exploring global trade logistics, market entry strategies, and cross-border unit economics.\n\nStatus: Active reading interest. Zero external publication claimed.",
    relatedRoute: '/education',
  },
  {
    id: 'interest-hitl-ai',
    title: 'Human-in-the-Loop AI Workflows in Everyday Software',
    type: 'Research Interest',
    dateStatus: 'Product Architecture Interest',
    topics: ['Artificial Intelligence', 'Technology'],
    summary:
      'Designing assistive interfaces—like Daybook’s Intelligent Personal Assistant and Math Compass’s AI Coach—where AI proposes actions and users retain explicit approval.',
    fullText:
      "Rather than allowing autonomous agents to silently alter calendars or records, human-in-the-loop patterns keep the user in control: AI synthesizes context, drafts structured proposals, and executes only after explicit confirmation.\n\nThis philosophy directly guides Daybook's Intelligent Personal Assistant approval flow and planned multi-model router exploration.\n\nStatus: Ongoing design interest. Zero external publication claimed.",
    relatedRoute: '/projects/daybook',
  },
];

export const SKILLS_MATRIX: SkillItem[] = [
  { name: 'Commercial Property Analysis', category: 'Business & Finance', level: 'Fundamentals', note: 'Project Destined Level I' },
  { name: 'Operating Income & Expenses (NOI)', category: 'Business & Finance', level: 'Fundamentals', note: 'Project Destined Level I' },
  { name: 'Market Research & Evaluation', category: 'Business & Finance', level: 'Applied', note: 'CRE training & retail placement' },
  { name: 'Pricing & Unit Margins', category: 'Business & Finance', level: 'Applied', note: "Chef King's Table" },
  { name: 'Agricultural Operations & QC', category: 'Operations & Leadership', level: 'Applied', note: '6+ years · TSU Academy' },
  { name: 'Retail Negotiation & Placement', category: 'Operations & Leadership', level: 'Applied', note: '2 independent local stores' },
  { name: 'Adaptive Program Support', category: 'Operations & Leadership', level: 'Applied', note: 'Nashville Parks & ~3 yrs informal' },
  { name: 'Conflict Resolution & Inclusion', category: 'Operations & Leadership', level: 'Applied', note: 'Community & pool supervision' },
  { name: 'React, TypeScript & Vite', category: 'Technology', level: 'Builder', note: 'Math Compass, Daybook & portfolio' },
  { name: 'Tailwind CSS & UI Systems', category: 'Technology', level: 'Builder', note: 'Accessible responsive design' },
  { name: 'AI-Assisted Product Workflows', category: 'Technology', level: 'Certified', note: 'Google AI Professional, Google AI Essentials & Claude Academy' },
  { name: 'Firebase & Server Integration', category: 'Technology', level: 'Working', note: 'App architecture & auth patterns' },
  { name: 'English', category: 'Languages', level: 'Native', note: 'Written & spoken' },
  { name: 'Spanish', category: 'Languages', level: 'Introductory', note: 'Continued language study' },
];

export const INTEREST_MEDIA = {
  chess: {
    src: '/assets/interests/chess.jpg',
    alt: 'Classic wooden and ivory Staunton chess pieces arranged on a chessboard',
    caption: 'Classical Staunton chess set — strategy & pattern recognition.',
  },
  reading: {
    src: '/assets/interests/reading.jpg',
    alt: 'Historic Long Room library lined with multi-story wooden bookshelves and marble busts',
    caption: 'The Long Room, Trinity College Dublin — Wikimedia Commons.',
  },
  japan: {
    src: '/assets/aistudio/20261016_141608_442247_e5ce5c96.jpg',
    alt: 'Sculpted Japanese pine and garden trees framed against a misty mountain forest',
    caption: 'Misty pines & garden · Japan, 2026',
    credit: 'Personal photograph',
  },
} as const;

export const NEWPORT_TRIP_PHOTOS = [
  {
    src: '/assets/aistudio/IMG_3988_a72eb7c7.jpg',
    alt: 'Silhouette sitting on coastal rocks watching sunset beside a lighthouse in Newport, Rhode Island',
    caption: 'Sunset by the lighthouse · Newport, RI, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/aistudio/IMG_4027_7041cf95.jpg',
    alt: 'Sailboat gliding across golden sunlit water at sunset in Newport, Rhode Island',
    caption: 'Golden hour sailboat · Newport, RI, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/aistudio/IMG_3980_51dd7867.jpg',
    alt: 'Rocky coastline catching bright afternoon sun over the water in Newport, Rhode Island',
    caption: 'Rocky coastline · Newport, RI, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-center',
  },
] as const;

export const JAPAN_TRIP_PHOTOS = [
  {
    src: '/assets/aistudio/20261016_143946_413527_d517fbc4.jpg',
    alt: 'Five-story red and slate temple pagoda framed under dark wooden eaves in Japan',
    caption: 'Five-story pagoda · Japan, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-[50%_45%]',
  },
  {
    src: '/assets/aistudio/IMG_5429_7f9f86ab.jpg',
    alt: 'Iced matcha drink held in front of a covered shopping arcade in Nara, Japan',
    caption: 'Matcha in a covered shopping arcade · Nara, Japan, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/aistudio/20261017_002403_481CA7_2a0df723.jpg',
    alt: 'Spotted sika deer resting calmly on grass beside a tree-lined park road in Japan',
    caption: 'Resting sika deer · Japan, 2026',
    credit: 'Personal photograph',
    objectPosition: 'object-center',
  },
] as const;

export interface ClassicalPiece {
  id: string;
  composer: string;
  work: string;
  era: string;
  featured?: boolean;
  portraitSrc: string;
  portraitAlt: string;
  portraitCredit: string;
  reflection: string;
  history?: string;
  movements?: string[];
  details: string;
}

export const CLASSICAL_REPERTOIRE: ClassicalPiece[] = [
  {
    id: 'mozart-requiem',
    composer: 'Wolfgang Amadeus Mozart',
    work: 'Requiem in D minor, K. 626',
    era: 'Classical · 1791',
    featured: true,
    portraitSrc: '/assets/composers/mozart.jpg',
    portraitAlt: 'Historical portrait of Wolfgang Amadeus Mozart in a red coat by Barbara Krafft',
    portraitCredit: 'Portrait by Barbara Krafft (1819) · Public Domain',
    reflection:
      'Unmatched architectural tension and emotional weight—especially the opening Introitus, the soaring Rex tremendae, and the quiet grief of the Lacrimosa. Listening closely reinforces how structure and restraint amplify every phrase.',
    history:
      'In the summer of 1791, an anonymous messenger commissioned Mozart to write a Requiem Mass—later revealed to be Count Franz von Walsegg, who intended to honor his late wife. Mozart composed furiously while his health deteriorated and died on December 5, 1791, leaving the score unfinished after only eight bars of the Lacrimosa. His student Franz Xaver Süssmayr (working alongside Joseph Eybler and others) completed the remaining movements from Mozart’s drafts and sketches. Knowing it was Mozart’s final, incomplete work gives its solemnity, urgency, and tenderness an extraordinary emotional depth.',
    details: 'Key: D minor · Scoring: SATB soloists, choir & orchestra · Catalog: K. 626',
  },
  {
    id: 'holst-brook-green',
    composer: 'Gustav Holst',
    work: 'Brook Green Suite, H. 190',
    era: '20th Century English · 1933',
    portraitSrc: '/assets/composers/holst.jpg',
    portraitAlt: 'Archival portrait photograph of English composer Gustav Holst wearing round glasses',
    portraitCredit: 'Archival photograph (c. 1921) · Public Domain',
    reflection:
      'Composed late in Holst’s life for string orchestra, Brook Green Suite pairs warmth with crisp economy across three tightly connected movements—none containing a wasted bar.',
    movements: ['I. Prelude', 'II. Air', 'III. Dance'],
    details: 'Scoring: String orchestra · Complete three-movement suite · Catalog: H. 190',
  },
  {
    id: 'bach-cello-1',
    composer: 'Johann Sebastian Bach',
    work: 'Cello Suite No. 1 in G Major, BWV 1007: Prelude',
    era: 'Baroque · c. 1717–1723',
    portraitSrc: '/assets/composers/bach.jpg',
    portraitAlt: 'Historical oil portrait of Johann Sebastian Bach by Elias Gottlob Haussmann',
    portraitCredit: 'Portrait by Elias Gottlob Haussmann (1748) · Public Domain',
    reflection:
      'A single unaccompanied cello creating complete harmonic architecture. A quiet benchmark for clarity, patience, and mathematical elegance in creative work.',
    details: 'Key: G major · Instrument: Solo cello · Movement: Prelude · Catalog: BWV 1007',
  },
];

export const SITE_DIRECTORY: { num: string; label: string; route: RoutePath; desc: string }[] = [
  { num: '01', label: 'About Me', route: '/about', desc: 'Background, principles & executive term-sheet summary' },
  { num: '02', label: 'Professional Experience', route: '/experience', desc: "Career progression, Chef King's Table, Nashville Parks & Community Impact" },
  { num: '03', label: 'Projects & Case Studies', route: '/projects', desc: 'Math Compass & Daybook deep-dive product architecture' },
  { num: '04', label: 'Research & Publications', route: '/research', desc: 'Working papers, original briefs, exercises & study interests' },
  { num: '05', label: 'Education & Certifications', route: '/education', desc: 'Liberty University, TSU Academy, Project Destined, Google AI & Claude Academy' },
  { num: '06', label: 'Personal Interests', route: '/interests', desc: 'Chess (ACM), reading, traveling & classical repertoire' },
  { num: '07', label: 'Document Library', route: '/library', desc: 'Résumé PDF, Full Portfolio PDF, certificates & working papers' },
  { num: '08', label: 'Contact', route: '/contact', desc: 'Direct inquiry form, email copy & social channels' },
];
