export type RepoStatus =
  | 'Live'
  | 'Prototype'
  | 'Experiment'
  | 'Archived'
  | 'Documentation only';

export type AuditedGitHubAccount =
  | 'Itisnotme9108'
  | 'knotiqueoffic-max'
  | 'bhamardiwalamadhav9108-wq'
  | 'ekaivasutram'
  | 'siyaraminfrastructurecrm';

export interface GitHubAccountAuditSummary {
  account: AuditedGitHubAccount;
  profileUrl: string;
  publicRepoCount: number;
  note: string;
}

export interface PublicGitHubRepo {
  name: string;
  full_name: string;
  account: AuditedGitHubAccount;
  html_url: string;
  private: false;
  description: string | null;
  readmeSummary: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  forks: number;
  updated_at: string;
  homepage: string | null;
  verifiedLiveUrl?: string;
  homepageAuditNote?: string;
  isFork: boolean;
  isArchived: boolean;
  introduction: string;
  status: RepoStatus;
  auditNote?: string;
}

export const GITHUB_AUDIT_DATE = '2026-12-26';

export const NO_DESCRIPTION_FALLBACK = 'No public description provided.';

export const auditedGitHubAccounts: GitHubAccountAuditSummary[] = [
  {
    account: 'Itisnotme9108',
    profileUrl: 'https://github.com/Itisnotme9108',
    publicRepoCount: 8,
    note: 'AI/infra experiments, VITALIS 3D frontend & fork, storefront builds, and local email studio.',
  },
  {
    account: 'knotiqueoffic-max',
    profileUrl: 'https://github.com/knotiqueoffic-max',
    publicRepoCount: 2,
    note: 'Knotique Business Management App (nsfb-9108) and SWAFlibs character design repo.',
  },
  {
    account: 'bhamardiwalamadhav9108-wq',
    profileUrl: 'https://github.com/bhamardiwalamadhav9108-wq',
    publicRepoCount: 2,
    note: 'Portfolio source repository and lead-related placeholder repo.',
  },
  {
    account: 'ekaivasutram',
    profileUrl: 'https://github.com/ekaivasutram',
    publicRepoCount: 1,
    note: 'One empty public repository present at audit time.',
  },
  {
    account: 'siyaraminfrastructurecrm',
    profileUrl: 'https://github.com/siyaraminfrastructurecrm',
    publicRepoCount: 0,
    note: '0 public repositories returned by GitHub API at audit time.',
  },
];

/**
 * Verified public repositories fetched via:
 * GET https://api.github.com/users/{username}/repos?per_page=100&type=public&sort=updated
 * Filtered strictly to private === false and non-disabled repos.
 */
export const publicGitHubRepos: PublicGitHubRepo[] = [
  {
    name: 'legendary-meme',
    full_name: 'Itisnotme9108/legendary-meme',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/legendary-meme',
    private: false,
    description: null,
    readmeSummary:
      'Local Bulk Email Marketing Studio — a locally hosted Windows app built with FastAPI, SQLAlchemy, SQLite, Vanilla JS, Quill.js, and Chart.js supporting local SMTP and optional Mailchimp Marketing API.',
    language: 'Python',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-12-25T18:40:30Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction:
      'A locally hosted Windows email marketing application built with FastAPI, SQLAlchemy, SQLite, Vanilla JS, Quill.js, and Chart.js. Supports local SMTP infrastructure (such as Hostinger or Gmail SMTP) and optional Mailchimp Marketing API integration through one interface.',
    status: 'Prototype',
  },
  {
    name: 'AdAg-E',
    full_name: 'Itisnotme9108/AdAg-E',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/AdAg-E',
    private: false,
    description: null,
    readmeSummary:
      'YourVideo (evolved from YourVoice) — real-time audio/video infrastructure with FastAPI control plane, LiveKit Cloud media transport, TypeScript client SDK, developer console, and playground.',
    language: 'TypeScript',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-12-19T03:53:24Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction:
      'Developer-facing real-time audio and video infrastructure platform (YourVideo, evolved from YourVoice) powered by a FastAPI control plane, LiveKit Cloud media transport, and a TypeScript client SDK. Includes local verification reports in STATUS.md while live LiveKit Cloud E2E and SIP telephony remain planned milestones.',
    status: 'Prototype',
  },
  {
    name: 'cautious-giggle',
    full_name: 'Itisnotme9108/cautious-giggle',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/cautious-giggle',
    private: false,
    description: null,
    readmeSummary: null,
    language: null,
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-12-08T15:39:41Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction: NO_DESCRIPTION_FALLBACK,
    status: 'Experiment',
    auditNote: 'Empty public repository (no README or files at audit time).',
  },
  {
    name: 'Ekaiva-Sutram',
    full_name: 'Itisnotme9108/Ekaiva-Sutram',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/Ekaiva-Sutram',
    private: false,
    description: null,
    readmeSummary:
      'Editorial Resort & Swimwear — handmade crochet swimwear storefront built with pure HTML5, CSS3, and vanilla JavaScript featuring independent top/bottom sizing, quick views, seasonal filters, bespoke inquiry form, and localStorage cart.',
    language: 'HTML',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-12-03T15:27:26Z',
    homepage: 'https://ekaiva-sutram.vercel.app',
    homepageAuditNote: 'Homepage URL returned HTTP 404 during audit.',
    isFork: false,
    isArchived: false,
    introduction:
      'An artisanal e-commerce storefront for handmade crochet swimwear, bikinis, one-piece swimsuits, cover-ups, and beach accessories built with pure HTML5, CSS3, and vanilla JavaScript. Features independent top/bottom sizing, capsule filters, bespoke measurement inquiries, and a localStorage shopping bag with Stripe Payment Link hooks.',
    status: 'Prototype',
  },
  {
    name: 'upgraded-meme',
    full_name: 'bhamardiwalamadhav9108-wq/upgraded-meme',
    account: 'bhamardiwalamadhav9108-wq',
    html_url: 'https://github.com/bhamardiwalamadhav9108-wq/upgraded-meme',
    private: false,
    description: "it's for lead",
    readmeSummary: null,
    language: null,
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-12-03T06:12:13Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction: "GitHub description: \"it's for lead\". No README is present in this repository.",
    status: 'Experiment',
    auditNote: 'Empty public repository (no README or files at audit time).',
  },
  {
    name: 'nsfb-9108',
    full_name: 'knotiqueoffic-max/nsfb-9108',
    account: 'knotiqueoffic-max',
    html_url: 'https://github.com/knotiqueoffic-max/nsfb-9108',
    private: false,
    description: 'This repo does not contain any useful information.',
    readmeSummary:
      'Knotique — full-stack Business Management App for a handmade crochet products business managing production, inventory, raw materials, workers, costing, and multi-platform orders (Flipkart, Meesho, Myntra, Etsy, Amazon).',
    language: 'JavaScript',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-11-30T18:38:57Z',
    homepage: null,
    verifiedLiveUrl: 'https://knotiquebusinessmanager.netlify.app/',
    homepageAuditNote: 'Deployed portal verified HTTP 200 on Netlify.',
    isFork: false,
    isArchived: false,
    introduction:
      'Full-stack web application for managing a handmade crochet products business, uniting production, inventory, raw materials, worker payouts, costing, and multi-platform orders (Flipkart, Meesho, Myntra, Etsy, Amazon). Built with React, Vite, Tailwind CSS, Zustand, React Query, Node.js/Express, and SQLite/Knex.js.',
    status: 'Live',
    auditNote:
      'GitHub description says "This repo does not contain any useful information", while README documents Knotique Business Management App.',
  },
  {
    name: 'Portfolio',
    full_name: 'bhamardiwalamadhav9108-wq/Portfolio',
    account: 'bhamardiwalamadhav9108-wq',
    html_url: 'https://github.com/bhamardiwalamadhav9108-wq/Portfolio',
    private: false,
    description: null,
    readmeSummary:
      'Personal portfolio website for Madhav Bhamardiwala built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and a floating HTML5 Canvas binary background.',
    language: 'TypeScript',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-11-30T08:12:29Z',
    homepage: null,
    verifiedLiveUrl: 'https://bonny-white-panther-86.hostingersite.com/',
    homepageAuditNote: 'Deployed live on Hostinger (HTTP 200).',
    isFork: false,
    isArchived: false,
    introduction:
      'Source repository for Madhav Bhamardiwala’s personal portfolio built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and an HTML5 Canvas binary background animation. Deployed to Hostinger via Git auto-deployment.',
    status: 'Live',
  },
  {
    name: 'VITALIS-Frontend',
    full_name: 'Itisnotme9108/VITALIS-Frontend',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/VITALIS-Frontend',
    private: false,
    description: null,
    readmeSummary:
      'VITALIS — astronaut physiological research and biomedical surveillance interface integrating BodyParts3D 4.0 (2,234 selectable meshes, 15 biological systems) via Three.js.',
    language: 'TypeScript',
    topics: [],
    stars: 0,
    forks: 1,
    updated_at: '2026-11-15T15:36:46Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction:
      'Physiological research and biomedical telemetry interface prototype integrating the BodyParts3D 4.0 adult male reference atlas (2,234 selectable meshes across 15 biological systems) with Three.js. Focused on interactive 3D anatomical inspection and telemetry dashboard layouts.',
    status: 'Prototype',
  },
  {
    name: 'human-atlas-components-for-the-VITALIS',
    full_name: 'Itisnotme9108/human-atlas-components-for-the-VITALIS',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/human-atlas-components-for-the-VITALIS',
    private: false,
    description:
      'Open-source 3D anatomy explorer: 2,234 selectable BodyParts3D meshes, system layers, search, and exploded views.',
    readmeSummary:
      'Forked interactive 3D anatomy explorer built with React, Three.js, and shadcn/ui for exploring BodyParts3D meshes, 15 anatomical systems, and 3,432 named concepts.',
    language: null,
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-11-15T11:05:15Z',
    homepage: 'https://human-atlas-seven.vercel.app',
    homepageAuditNote: 'Homepage URL returned HTTP 503 during audit.',
    isFork: true,
    isArchived: false,
    introduction:
      'Forked open-source 3D anatomy explorer built with React, Three.js, and shadcn/ui covering 2,234 selectable BodyParts3D meshes, 15 anatomical systems, search over 3,432 named concepts, and exploded views.',
    status: 'Experiment',
  },
  {
    name: 'SWAFlibs-Character-design',
    full_name: 'knotiqueoffic-max/SWAFlibs-Character-design',
    account: 'knotiqueoffic-max',
    html_url: 'https://github.com/knotiqueoffic-max/SWAFlibs-Character-design',
    private: false,
    description: "We'll do SWAFlibs Character design",
    readmeSummary: null,
    language: 'HTML',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-10-28T22:13:31Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction:
      'GitHub description: "We\'ll do SWAFlibs Character design". No README is provided in this repository.',
    status: 'Experiment',
  },
  {
    name: 'nsfeh',
    full_name: 'ekaivasutram/nsfeh',
    account: 'ekaivasutram',
    html_url: 'https://github.com/ekaivasutram/nsfeh',
    private: false,
    description: null,
    readmeSummary: null,
    language: null,
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-10-28T16:09:09Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction: NO_DESCRIPTION_FALLBACK,
    status: 'Experiment',
    auditNote: 'Empty public repository (no README or files at audit time).',
  },
  {
    name: 'bookish-invention',
    full_name: 'Itisnotme9108/bookish-invention',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/bookish-invention',
    private: false,
    description: null,
    readmeSummary:
      'Earlier Editorial Resort & Swimwear crochet storefront repo built with HTML5, CSS3, and vanilla JavaScript. README contains an unresolved Git merge conflict marker.',
    language: 'HTML',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-09-02T18:16:44Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction:
      'Handmade crochet swimwear and resortwear storefront repository built with HTML5, CSS3, and vanilla JavaScript, covering dual top/bottom sizing, quick views, seasonal filters, and a localStorage shopping bag.',
    status: 'Experiment',
    auditNote: 'README currently includes an unresolved Git merge conflict marker.',
  },
  {
    name: 'Talkie-project',
    full_name: 'Itisnotme9108/Talkie-project',
    account: 'Itisnotme9108',
    html_url: 'https://github.com/Itisnotme9108/Talkie-project',
    private: false,
    description: null,
    readmeSummary: null,
    language: 'HTML',
    topics: [],
    stars: 0,
    forks: 0,
    updated_at: '2026-03-09T03:01:51Z',
    homepage: null,
    isFork: false,
    isArchived: false,
    introduction: NO_DESCRIPTION_FALLBACK,
    status: 'Experiment',
    auditNote: 'README contains only the repository title heading.',
  },
];

export const REPO_LANGUAGES = Array.from(
  new Set(publicGitHubRepos.map((r) => r.language ?? 'Unspecified'))
).sort();

export const REPO_STATUSES: RepoStatus[] = [
  'Live',
  'Prototype',
  'Experiment',
  'Archived',
  'Documentation only',
];
