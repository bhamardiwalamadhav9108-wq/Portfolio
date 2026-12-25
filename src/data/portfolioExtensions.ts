export interface BuildLogEntry {
  id: string;
  date: string;
  status: 'Active' | 'Updated' | 'In Progress' | 'Audit Verified';
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl?: string;
  tags: string[];
}

export interface WritingEntry {
  id: string;
  kind: 'Publication' | 'Engineering Docs' | 'Draft Note';
  title: string;
  summary: string;
  status: 'Published' | 'Public Docs' | 'Pending Publication';
  url?: string;
  urlLabel?: string;
  tags: string[];
}

export interface ExperienceEntry {
  id: string;
  org: string;
  track: 'Venture / Work' | 'Work' | 'Education';
  roleLabel: string;
  timeframeLabel: string;
  summary: string;
  statusNote: string;
}

/**
 * Grounded strictly in verified GitHub updated_at timestamps, git history,
 * and supplied portfolio-audit status labels. No invented metrics or dates.
 */
export const buildLogEntries: BuildLogEntry[] = [
  {
    id: 'log-portfolio-redesign',
    date: '2026-12-26',
    status: 'Audit Verified',
    title: 'Incremental Portfolio Redesign & 5-Account GitHub Audit',
    summary:
      'Audited all 13 public repositories (private: false) across five GitHub accounts, preserved the existing token palette and binary canvas animation, and added structured case studies, Public Repo Lab filtering, Build Log, Writing, and Experience sections.',
    sourceLabel: 'bhamardiwalamadhav9108-wq/Portfolio',
    sourceUrl: 'https://github.com/bhamardiwalamadhav9108-wq/Portfolio',
    tags: ['React 19', 'TypeScript', 'Hostinger'],
  },
  {
    id: 'log-legendary-meme',
    date: '2026-12-25',
    status: 'Updated',
    title: 'Local Bulk Email Marketing Studio (legendary-meme)',
    summary:
      'Latest public push on Itisnotme9108/legendary-meme — local Windows FastAPI + SQLite email campaign studio supporting SMTP and optional Mailchimp API integration.',
    sourceLabel: 'Itisnotme9108/legendary-meme',
    sourceUrl: 'https://github.com/Itisnotme9108/legendary-meme',
    tags: ['Python', 'FastAPI', 'SMTP'],
  },
  {
    id: 'log-yourvideo-adage',
    date: '2026-12-19',
    status: 'Updated',
    title: 'YourVoice / YourVideo LiveKit Foundation (AdAg-E)',
    summary:
      'Public STATUS.md records local control-plane, AI runtime, SDK, frontend, and playground checks passing on the LiveKit Cloud abstraction. Live cloud E2E and SIP telephony adapter remain next milestones.',
    sourceLabel: 'Itisnotme9108/AdAg-E',
    sourceUrl: 'https://github.com/Itisnotme9108/AdAg-E',
    tags: ['LiveKit', 'TypeScript', 'FastAPI'],
  },
  {
    id: 'log-marketing-machine',
    date: 'Active Track',
    status: 'In Progress',
    title: 'Marketing Machine — Automation Platform Validation',
    summary:
      'Consolidating campaign automation workflows and validating end-to-end marketing execution. Quantitative outcomes and live SaaS telemetry remain pending.',
    sourceLabel: 'Featured System 01',
    tags: ['Automation', 'Validation'],
  },
  {
    id: 'log-ekaiva-sutram',
    date: '2026-12-03',
    status: 'Updated',
    title: 'Editorial Resort Crochet Storefront (Ekaiva-Sutram)',
    summary:
      'Pure HTML5/CSS3/vanilla JS storefront repository updated with dual top/bottom sizing and bespoke fit inquiry flow. Note: Vercel homepage returned HTTP 404 during the 2026-12-26 audit.',
    sourceLabel: 'Itisnotme9108/Ekaiva-Sutram',
    sourceUrl: 'https://github.com/Itisnotme9108/Ekaiva-Sutram',
    tags: ['HTML/CSS/JS', 'E-Commerce'],
  },
  {
    id: 'log-clothzie-prelaunch',
    date: 'Active Track',
    status: 'Active',
    title: 'Clothzie Storefront Pre-Launch Setup',
    summary:
      'clothziestore.com responded HTTP 200 on Hostinger/WooCommerce pre-launch staging while catalog SKUs and secondary pages are finalized.',
    sourceLabel: 'clothziestore.com',
    sourceUrl: 'https://clothziestore.com/',
    tags: ['WooCommerce', 'Streetwear'],
  },
];

export const writingEntries: WritingEntry[] = [
  {
    id: 'writing-mbwriterzzz',
    kind: 'Publication',
    title: 'MBWriterzzz — Independent Film & Pop-Culture Publication',
    summary:
      'WordPress editorial publication hosting long-form film reviews, box office breakdowns, and pop-culture commentary. Operating this site surfaced the real workflow friction behind the Multi-Agent AI Blogging Platform.',
    status: 'Published',
    url: 'https://mbwriterzzz.com/',
    urlLabel: 'Visit mbwriterzzz.com',
    tags: ['Editorial', 'WordPress', 'SEO'],
  },
  {
    id: 'writing-yourvideo-status',
    kind: 'Engineering Docs',
    title: 'YourVideo Platform Status & Verification Matrix (STATUS.md)',
    summary:
      'Public engineering note separating verified local test suites (pytest, Vitest, typecheck, build) from unverified external dependencies (LiveKit Cloud credentials, PostgreSQL/Redis, Docker).',
    status: 'Public Docs',
    url: 'https://github.com/Itisnotme9108/AdAg-E/blob/main/STATUS.md',
    urlLabel: 'Read STATUS.md on GitHub',
    tags: ['Testing', 'LiveKit', 'Honest Reporting'],
  },
  {
    id: 'writing-yourvideo-roadmap',
    kind: 'Engineering Docs',
    title: 'YourVideo Roadmap: Control Plane, AI Agents & Planned SIP',
    summary:
      'Public technical roadmap outlining completed LiveKit foundation work alongside planned milestones including LiveKitSIPTelephonyAdapter and Egress recording.',
    status: 'Public Docs',
    url: 'https://github.com/Itisnotme9108/AdAg-E/blob/main/ROADMAP.md',
    urlLabel: 'Read ROADMAP.md on GitHub',
    tags: ['Architecture', 'WebRTC', 'SIP Roadmap'],
  },
  {
    id: 'writing-multi-agent-notes',
    kind: 'Draft Note',
    title: 'Separating Generation from Auditing in Multi-Agent Content Pipelines',
    summary:
      'Planned write-up capturing lessons from sequential drafting, cliché checking, SEO scoring, and LLM provider waterfalls. Evidence and published article link pending.',
    status: 'Pending Publication',
    tags: ['Multi-Agent AI', 'CLI Pipelines'],
  },
  {
    id: 'writing-craft-unit-economics',
    kind: 'Draft Note',
    title: 'BOM Costing & Small-Batch Operations for Handmade Commerce',
    summary:
      'Planned field note grounded in building Knotique Business Manager for raw material deductions, artisan piece rates, and multi-marketplace CSV order ingestion.',
    status: 'Pending Publication',
    tags: ['Unit Economics', 'Operations'],
  },
];

/**
 * Requested Experience timeline entities: MADz, Emsuez, and Education.
 * Unsupplied titles, dates, and degrees are intentionally marked pending
 * rather than fabricated.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'exp-madz',
    org: 'MADz',
    track: 'Venture / Work',
    roleLabel: 'Role details pending confirmation',
    timeframeLabel: 'Dates pending',
    summary:
      'Entry included from portfolio-audit scope. Specific title, tenure, deliverables, and verifiable outcomes are pending confirmation — no details invented.',
    statusNote: 'Evidence pending',
  },
  {
    id: 'exp-emsuez',
    org: 'Emsuez',
    track: 'Work',
    roleLabel: 'Role details pending confirmation',
    timeframeLabel: 'Dates pending',
    summary:
      'Entry included from portfolio-audit scope. Specific title, tenure, responsibilities, and measurable outcomes are pending confirmation — no details invented.',
    statusNote: 'Evidence pending',
  },
  {
    id: 'exp-education',
    org: 'Education',
    track: 'Education',
    roleLabel: 'Institution & degree pending confirmation',
    timeframeLabel: 'Years pending',
    summary:
      'Academic institution, program name, graduation timeline, and coursework details were not supplied in this repository and will be added once confirmed.',
    statusNote: 'Details pending',
  },
];
