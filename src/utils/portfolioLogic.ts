export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
  companyWebsite?: string; // honeypot
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Partial<Record<'name' | 'email' | 'message', string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  if (input.companyWebsite && input.companyWebsite.trim().length > 0) {
    return { valid: false, isSpam: true, errors: {} };
  }

  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}

export function buildMailtoHref(
  recipient: string,
  input: Pick<ContactFormInput, 'name' | 'email' | 'message'>
): string {
  const subject = `Portfolio Inquiry from ${input.name.trim() || 'Visitor'}`;
  const bodyLines = [
    input.message.trim(),
    '',
    '—',
    `Sent by: ${input.name.trim()}`,
    `Reply to: ${input.email.trim()}`,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  // URLSearchParams encodes spaces as '+'; mailto clients prefer '%20'
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export function wrapTimelineIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export function clampParallaxOffset(scrollY: number, factor: number, maxPx: number): number {
  if (scrollY <= 0) return 0;
  const raw = scrollY * factor;
  if (Math.abs(raw) > maxPx) {
    return raw < 0 ? -maxPx : maxPx;
  }
  return raw;
}

export interface FilterableItem {
  topics: string[];
  type: string;
}

export function filterResearchItems<T extends FilterableItem>(
  items: readonly T[],
  topic: string,
  type: string
): T[] {
  return items.filter((item) => {
    const topicMatch = topic === 'All' || item.topics.includes(topic);
    const typeMatch = type === 'All' || item.type === type;
    return topicMatch && typeMatch;
  });
}

export interface SkillItem {
  name: string;
  category: string;
  level: string;
  note: string;
}

export function filterSkills(skills: readonly SkillItem[], category: string): SkillItem[] {
  if (category === 'All') return [...skills];
  return skills.filter((s) => s.category === category);
}

export function countByType<T extends { type: string }>(items: readonly T[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    counts[item.type] = (counts[item.type] ?? 0) + 1;
  }
  return counts;
}
