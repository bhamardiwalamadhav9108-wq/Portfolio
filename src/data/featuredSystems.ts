import type { Project, ProjectCategory, ProjectDevelopmentStatus } from './projects';

export type SystemStatusLabel =
  | 'In Progress / Validate'
  | 'Validated Prototype (Pending Public Proof)'
  | 'Prototype (Implemented + Planned Scope)'
  | 'Concept / Prototype';

export interface StructuredCaseStudy {
  problem: string;
  vision: string;
  personalContribution: string;
  architecture: string;
  stackRationale: string;
  challenges: string;
  validationEvidence: string;
  resultsAndFutureDirection: string;
}

export interface FeaturedSystem {
  id: string;
  index: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  statusLabel: SystemStatusLabel;
  mappedStatus: ProjectDevelopmentStatus;
  category: ProjectCategory;
  technologies: string[];
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  image: string;
  imageAlt: string;
  implementedScope: string[];
  plannedScope: string[];
  caseStudy: StructuredCaseStudy;
}

export const featuredSystems: FeaturedSystem[] = [
  {
    id: 'marketing-machine',
    index: '01',
    name: 'Marketing Machine',
    shortTitle: 'Marketing Machine',
    subtitle: 'AI-Powered Marketing & Automation Platform',
    summary:
      'An AI-powered marketing and automation platform currently in active progress and validation. Public companion evidence exists for local bulk email campaign infrastructure (Itisnotme9108/legendary-meme).',
    statusLabel: 'In Progress / Validate',
    mappedStatus: 'In Development',
    category: 'AI & Intelligent Systems',
    technologies: ['Python', 'FastAPI', 'SQLite', 'SMTP / Mailchimp API', 'Automation Workflows'],
    repoUrl: 'https://github.com/Itisnotme9108/legendary-meme',
    repoLabel: 'Related public repo: legendary-meme',
    image: '/images/projects/market-agent.svg',
    imageAlt:
      'Conceptual architecture visual representing Marketing Machine automation and workflow orchestration',
    implementedScope: [
      'Public companion repo (Itisnotme9108/legendary-meme) provides Local Bulk Email Marketing Studio using FastAPI, SQLAlchemy, SQLite, Vanilla JS, Quill.js, and Chart.js.',
      'Dual email transport support documented in README: local SMTP (Hostinger/Gmail/compatible SMTP) and optional Mailchimp Marketing API.',
    ],
    plannedScope: [
      'End-to-end multi-channel marketing automation platform unification and external user validation.',
      'Public production deployment, deliverability telemetry benchmarks, and conversion measurements.',
    ],
    caseStudy: {
      problem:
        'Independent builders and small businesses juggle disconnected tools for outbound campaigns, content prep, contact lists, and follow-up workflows.',
      vision:
        'Bring repeatable campaign execution, email infrastructure, and AI-assisted marketing workflows into a modular platform owned by the operator rather than locked into high-fee suites.',
      personalContribution:
        'Leading product framing, automation workflow design, and local FastAPI/SMTP campaign tooling development (public email studio component available in Itisnotme9108/legendary-meme).',
      architecture:
        'Publicly verified component (`legendary-meme`): FastAPI backend, SQLAlchemy + SQLite persistence, provider abstraction across SMTP and optional Mailchimp API, and browser UI with Quill.js and Chart.js. Full Marketing Machine multi-channel orchestration remains in progress.',
      stackRationale:
        'FastAPI and SQLite keep local Windows deployment lightweight and inspectable without mandatory cloud containers or subscription overhead, while keeping provider adapters decoupled.',
      challenges:
        'Balancing automation speed with honest deliverability safeguards, suppression handling, and separating what runs reliably locally from what is still being validated.',
      validationEvidence:
        'Evidence pending — no public benchmark metrics, user counts, revenue outcomes, or live SaaS deployment are claimed. Related local email studio source is publicly inspectable at Itisnotme9108/legendary-meme.',
      resultsAndFutureDirection:
        'Status remains In Progress / Validate. Next steps focus on validating core workflows end-to-end, tightening campaign observability, and publishing verified outcomes only after real usage.',
    },
  },
  {
    id: 'sri-crm',
    index: '02',
    name: 'SRI-CRM',
    shortTitle: 'SRI-CRM',
    subtitle: 'Construction Management & Accounting ERP',
    summary:
      'Construction management and accounting ERP scoped from portfolio-audit context. Public repository siyaraminfrastructurecrm currently lists 0 public repos; automated test claims are held as Evidence pending until codebase confirmation.',
    statusLabel: 'Validated Prototype (Pending Public Proof)',
    mappedStatus: 'Prototype',
    category: 'Business & Digital Commerce',
    technologies: ['ERP Architecture', 'Construction Ops', 'Accounting Workflows', 'TypeScript / Web'],
    image: '/images/projects/knotique-manager.svg',
    imageAlt:
      'Structured modular ERP dashboard illustration representing SRI-CRM construction and accounting workflow areas',
    implementedScope: [
      'Portfolio-audit context classifies SRI-CRM as a construction management and accounting ERP prototype.',
      'No public source files are currently exposed under github.com/siyaraminfrastructurecrm (0 public repos returned by GitHub API on 2026-12-26).',
    ],
    plannedScope: [
      'Publicly verifiable documentation/demo artifacts or anonymized architecture notes.',
      'Independent audit confirmation of typecheck, build, unit test, and E2E validation results inside an accessible repository.',
    ],
    caseStudy: {
      problem:
        'Construction operations require coordinating site activity, materials, contractor records, and accounting entries without letting spreadsheets drift out of sync.',
      vision:
        'Unify operational site tracking and financial bookkeeping inside one structured ERP tailored to construction workflows.',
      personalContribution:
        'Defined and developed the SRI-CRM construction management and accounting ERP concept and prototype scope as captured in the supplied portfolio audit.',
      architecture:
        'Detailed module and database architecture is not publicly inspectable in the audited workspace or GitHub account; public architectural diagramming is pending.',
      stackRationale:
        'Evidence pending — stack internals are intentionally omitted here rather than inferred without access to the source repository.',
      challenges:
        'Modeling construction accounting workflows accurately while keeping private client/business records completely excluded from public portfolio showcases.',
      validationEvidence:
        'Evidence pending — per strict source-of-truth rules, automated validation claims (typechecking, builds, unit tests, and 12/12 E2E tests) are NOT displayed as verified here because the SRI-CRM codebase is not present in this workspace or public GitHub audit (siyaraminfrastructurecrm: 0 public repos).',
      resultsAndFutureDirection:
        'Status: Prototype (audit context: validated prototype, pending public proof). Future updates will attach sanitized screenshots, architecture notes, and verifiable test summaries once confirmable from repository artifacts.',
    },
  },
  {
    id: 'yourvoice',
    index: '03',
    name: 'YourVoice',
    shortTitle: 'YourVoice / YourVideo',
    subtitle: 'AI Voice & Real-Time Communication Infrastructure',
    summary:
      'Real-time voice/audio/video communication platform evolved publicly in Itisnotme9108/AdAg-E as YourVideo. Clearly separates implemented LiveKit WebRTC/room/API code from planned telephony and SIP infrastructure.',
    statusLabel: 'Prototype (Implemented + Planned Scope)',
    mappedStatus: 'Prototype',
    category: 'AI & Intelligent Systems',
    technologies: ['Python / FastAPI', 'LiveKit Cloud', 'TypeScript SDK', 'React', 'PostgreSQL / Redis'],
    repoUrl: 'https://github.com/Itisnotme9108/AdAg-E',
    repoLabel: 'View public repo: Itisnotme9108/AdAg-E',
    image: '/images/projects/bio-algo.svg',
    imageAlt:
      'Interconnected node graph illustration representing YourVoice control plane, rooms, and media routing',
    implementedScope: [
      'Control Plane (control-plane/): FastAPI, multi-tenant project/API key model (yvid_live_*), room lifecycle, unified permission grants mapped to LiveKit VideoGrants, opaque anonymous identities, kick/ban, and token revocation with provider disconnect.',
      'Media abstraction & SDK: MediaProvider + LiveKitMediaProvider (livekit-api 2.1.0) + MockMediaProvider; typed @yourvideo/client-sdk using livekit-client; React developer console (frontend/) and playground (playground/).',
      'Webhooks & safety: inbound LiveKit webhook handler (POST /v1/webhooks/livekit) with JWT + SHA-256 verification and idempotency ledger; non-destructive reconciliation engine.',
      'Documented local checks in STATUS.md (2026-12-19): Control Plane pytest 21 passed / 1 skipped, AI Agents 3 passed, AI Runtime 10 passed, SDK tests 4/4, Frontend & Playground typecheck + build passed.',
    ],
    plannedScope: [
      'LiveKit SIP telephony integration (`LiveKitSIPTelephonyAdapter` for `control-plane/app/adapters/telephony.py`) — NOT YET implemented.',
      'External LiveKit Cloud credentials & real multi-browser WebRTC A/V/screen-share E2E (`test_livekit_cloud_integration.py` skipped locally).',
      'Live PostgreSQL 16 + Alembic 0001–0006 & Redis execution in CI, LiveKit-native AI participant worker replacing legacy RTP adapters, and Egress recording/transcription.',
    ],
    caseStudy: {
      problem:
        'Embedding real-time voice, audio/video rooms, and AI participants directly into products requires strict tenant isolation, token scoping, webhook verification, and clean separation between control signaling and media transport.',
      vision:
        'Deliver an independent developer-facing communication infrastructure platform spanning room/API control planes, client SDKs, AI agent participation, and future telephony/SIP bridges.',
      personalContribution:
        'Built and documented the control-plane API, MediaProvider abstraction, LiveKit Cloud migration (from earlier YourVoice/mediasoup foundation to YourVideo/LiveKit), client SDK, developer console, playground, and verification documentation inside Itisnotme9108/AdAg-E.',
      architecture:
        'Control Plane (Python + FastAPI + PostgreSQL + Redis design) handles accounts, rooms, API keys, permissions, webhooks, metering, and audit logs without carrying media streams. LiveKit Cloud handles WebRTC SFU/ICE/STUN/TURN/DTLS-SRTP. `@yourvideo/client-sdk`, `frontend/`, and `playground/` communicate via LiveKit client SDKs.',
      stackRationale:
        'Migrating media transport from self-hosted mediasoup/coturn to LiveKit Cloud removes fragile local relay ops while keeping control-plane tenancy, billing quotas, and security boundaries vendor-decoupled behind `MediaProvider`.',
      challenges:
        'Keeping legacy YourVoice test baselines isolated while evolving to the YourVideo LiveKit architecture, handling provider disconnect/revocation reliably, and testing offline without live LiveKit Cloud, Docker, PostgreSQL, or Redis services installed.',
      validationEvidence:
        'Verified in public repo `Itisnotme9108/AdAg-E` (`STATUS.md`, 2026-12-19): Control Plane pytest (21 passed, 1 skipped — LiveKit Cloud skipped), Control Plane AI Agents pytest (3 passed), AI Runtime pytest (10 passed), Client SDK typecheck/build/test (4/4), Frontend & Playground typecheck/build (passed), Python compileall (passed). Live cloud WebRTC E2E and SIP telephony remain unverified/planned.',
      resultsAndFutureDirection:
        'Status: Prototype (implemented control-plane/WebRTC/SDK foundation + planned telephony/SIP). Next milestones per `ROADMAP.md`: LiveKit Cloud E2E verification, LiveKit-native AI participant adapter, Egress recording/transcription, and concrete `LiveKitSIPTelephonyAdapter`.',
    },
  },
  {
    id: 'multi-agent-ai-blogging-platform',
    index: '04',
    name: 'Multi-Agent AI Blogging Platform',
    shortTitle: 'Multi-Agent Blogging',
    subtitle: 'Agentic Content Creation & Editorial Infrastructure',
    summary:
      'Sequential multi-agent Node.js CLI pipeline splitting keyword research, editorial strategy, drafting, humanization, SEO scoring, and CMS export prep into inspectable quality gates. Status: Concept / Prototype.',
    statusLabel: 'Concept / Prototype',
    mappedStatus: 'Prototype',
    category: 'AI & Intelligent Systems',
    technologies: ['Node.js', 'JavaScript', 'Gemini / Groq / Ollama', 'Cheerio', 'WordPress REST API'],
    liveUrl: 'https://mbwriterzzz.com/',
    liveLabel: 'Related live testbed: mbwriterzzz.com',
    image: '/images/projects/multi-agent-content.svg',
    imageAlt:
      'Multi-stage pipeline diagram showing sequential AI editorial agents and multi-provider LLM fallback',
    implementedScope: [
      'Local developer-operated Node.js CLI orchestrator coordinating sequential editorial passes (Research, Editorial Strategy, Writer, Modernizer, Humanizer, SEO Optimizer, Reference, Style, Mistake Checker, SEO Score, Fixer, HTML Converter).',
      'Multi-provider LLM waterfall across Gemini, Groq, OpenRouter, and local Ollama plus WordPress/Blogger/Telegram formatting helpers.',
    ],
    plannedScope: [
      'Hosted multi-tenant web dashboard and selective stage re-runs.',
      'Automated factual citation verification benchmarks and public open-source release (no public GitHub repo audited for the CLI yet).',
    ],
    caseStudy: {
      problem:
        'Single-prompt article generation produces generic phrasing, inconsistent HTML heading structure, weak SEO alignment, and unreliable citations.',
      vision:
        'Turn editorial publishing into an inspectable multi-agent pipeline where generation, auditing, scoring, and CMS formatting happen as separate verifiable stages.',
      personalContribution:
        'Designed and built the Node.js CLI orchestrator, sequential agent prompt modules, multi-provider fallback routing, and publishing formatters informed by operating mbwriterzzz.com.',
      architecture:
        'Terminal-driven sequential pipeline passing structured artifacts through research (autocomplete/web context), drafting, critique/cliché checks, 5-dimension SEO scoring, fixer pass, JSON-LD generation, and CMS export formatting.',
      stackRationale:
        'Node.js CLI keeps iteration fast, local, and scriptable; a multi-provider waterfall prevents blocking when a single LLM API hits rate limits or quota ceilings.',
      challenges:
        'Preventing hallucinated citations, keeping editorial voice natural across multiple sequential LLM passes, and separating generation speed from reliable factual review.',
      validationEvidence:
        'Evidence pending — no public benchmark dataset, traffic/SEO outcome metrics, or public CLI repository exists in the audited GitHub accounts. Related WordPress testbed URL `mbwriterzzz.com` is listed in Hostinger account (request timed out during single check on 2026-12-26).',
      resultsAndFutureDirection:
        'Status: Concept / Prototype (local CLI workflow). Next steps focus on tighter citation checking, checkpoint recovery, and deciding which stages justify a lightweight web interface.',
    },
  },
];

/**
 * Adapter so any FeaturedSystem opens directly in the existing ProjectModal
 * with all 8 structured case-study fields intact.
 */
export function featuredSystemToShowcaseProject(system: FeaturedSystem): Project {
  return {
    id: system.id,
    index: system.index,
    name: system.name,
    tagline: system.subtitle,
    description: system.summary,
    shortDescription: system.subtitle,
    problemOrOpportunity: system.caseStudy.problem,
    contribution: system.caseStudy.personalContribution,
    category: system.category,
    status: system.mappedStatus,
    image: system.image,
    imageAlt: system.imageAlt,
    accentColor: system.index === '01' || system.index === '03' ? '#38BDF8' : '#A77BFF',
    isFeatured: true,
    tags: [system.statusLabel, ...system.technologies.slice(0, 3)],
    technologies: system.technologies,
    repoUrl: system.repoUrl,
    liveDeployment: system.liveUrl
      ? {
          provider: 'WordPress',
          url: system.liveUrl,
          label: system.liveLabel,
          isVerified: false,
        }
      : undefined,
    caseStudy: {
      challenge: system.caseStudy.problem,
      solution: system.caseStudy.architecture,
      keyHighlights: system.implementedScope,
    },
    caseStudyDetail: {
      statusLabel: system.statusLabel,
      implementedScope: system.implementedScope,
      plannedScope: system.plannedScope,
      ...system.caseStudy,
    },
    showcase: {
      projectNumber: system.index,
      subtitle: `${system.subtitle} — ${system.statusLabel}`,
      shortDescription: system.summary,
      overviewHeading: 'System Overview',
      overviewParagraphs: [system.summary, system.caseStudy.vision],
      contextHeading: 'Problem & Honest Scope',
      contextLead: system.caseStudy.problem,
      contextParagraphs: [system.caseStudy.challenges],
      approachHeading: 'Architecture & Stack Rationale',
      approachIntro: system.caseStudy.architecture,
      approachPillars: [
        {
          index: '01',
          title: 'Personal Contribution',
          body: system.caseStudy.personalContribution,
        },
        {
          index: '02',
          title: 'Stack Rationale',
          body: system.caseStudy.stackRationale,
        },
        {
          index: '03',
          title: 'Validation Evidence',
          body: system.caseStudy.validationEvidence,
        },
      ],
      additionalHeading: 'Results & Future Direction',
      additionalQuote: `“${system.statusLabel}”`,
      additionalNotes: [system.caseStudy.resultsAndFutureDirection],
      externalLink: system.repoUrl
        ? { url: system.repoUrl, label: system.repoLabel || 'View on GitHub' }
        : system.liveUrl
          ? { url: system.liveUrl, label: system.liveLabel || 'Open Related Site' }
          : null,
      statusNote: system.statusLabel,
    },
    isVisible: true,
  };
}
