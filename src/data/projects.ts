export type ProjectCategory =
  | 'Business Applications'
  | 'Web Development'
  | 'E-commerce'
  | 'Artificial Intelligence'
  | 'Experimental Projects';

export type ProjectDevelopmentStatus =
  | 'Live'
  | 'In Development'
  | 'Prototype'
  | 'Concept'
  | 'Placeholder';

export type ProjectEntryKind =
  | 'github-repo'
  | 'live-property'
  | 'internal-build'
  | 'concept';

export type GitHubSourceOwner =
  | 'Itisnotme9108'
  | 'knotiqueoffic-max'
  | 'bhamardiwalamadhav9108-wq'
  | 'ekaivasutram';

export interface ProjectLiveDeployment {
  provider: 'Netlify' | 'Vercel' | 'WordPress' | 'Hostinger' | 'Custom';
  url: string;
  label?: string;
  isVerified: boolean;
}

export interface ProjectCaseStudySection {
  challenge?: string;
  solution?: string;
  businessImpact?: string;
  sustainabilityAspect?: string;
  keyHighlights?: string[];
}

export interface ShowcaseDetailContent {
  projectNumber: string;
  subtitle: string;
  shortDescription: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  contextHeading: string;
  contextLead: string;
  contextParagraphs: string[];
  approachHeading: string;
  approachIntro: string;
  approachPillars: { index: string; title: string; body: string }[];
  galleryHeading?: string;
  galleryItems?: {
    label: string;
    caption: string;
    aspect: 'wide' | 'square' | 'portrait';
    src?: string;
  }[];
  additionalHeading: string;
  additionalQuote: string;
  additionalNotes: string[];
  externalLink?: { url: string; label: string } | null;
  statusNote?: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  shortDescription?: string;
  problemOrOpportunity: string;
  contribution: string;
  category: ProjectCategory;
  status: ProjectDevelopmentStatus;
  entryKind: ProjectEntryKind;
  /** Canonical GitHub source owner for verified public repositories. */
  sourceOwner?: GitHubSourceOwner;
  /** Full canonical owner/repository identifier. */
  repoFullName?: string;
  /** Exact canonical GitHub repository URL. */
  repositoryUrl?: string;
  /** Verified active frontend preview URL (populated only when live & matching). */
  previewUrl?: string;
  /** True only when previewUrl is verified accessible and matches this project. */
  previewAvailable: boolean;
  /** Future or currently unavailable deployment URL kept ready for activation. */
  futurePreviewUrl?: string;
  /** Honest note explaining preview availability or known HTTP status. */
  previewNote?: string;
  /** Fork attribution for forked public repositories. */
  isFork?: boolean;
  forkParent?: string;
  /** Latest push timestamp from GitHub API (ISO 8601) for sorting. */
  pushedAt?: string;
  /** Local image asset or schematic path; empty string triggers clean minimal card frame. */
  thumbnail: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  identityCaption?: string;
  accentColor: string;
  featured: boolean;
  isFeatured: boolean;
  featuredOrder?: number;
  layoutVariant?: 'spread-1' | 'spread-2' | 'spread-3';
  tags: string[];
  technologies: string[];
  liveDeployment?: ProjectLiveDeployment;
  caseStudy?: ProjectCaseStudySection;
  showcase: ShowcaseDetailContent;
  isVisible: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Business Applications',
  'Web Development',
  'E-commerce',
  'Artificial Intelligence',
  'Experimental Projects',
];

export const PROJECT_STATUSES: ProjectDevelopmentStatus[] = [
  'Live',
  'In Development',
  'Prototype',
];

export const projectsData: Project[] = [
  // =========================================================================
  // FEATURED PROJECTS (4 major spreads in Work; top 3 in Hero Featured)
  // =========================================================================
  {
    id: 'knotique-business-manager',
    index: '01',
    name: 'Knotique Business Manager',
    tagline: 'Operations software for handmade crochet production',
    description:
      'A live operations application for handmade crochet work. The linked repository documents product costing, production records, material inventory, worker payouts, and marketplace CSV imports.',
    shortDescription:
      'Production, materials, costing, payouts, and order imports in one operations app.',
    problemOrOpportunity:
      'The project brings production, materials, payouts, costing, and marketplace orders into a shared workflow for handmade commerce.',
    contribution:
      'The public codebase pairs a React and Vite frontend with an Express, Knex, and SQLite backend. Its README describes product costing, CSV imports, packing slips, and Admin, Vendor, and Sub-Vendor workspaces.',
    category: 'Business Applications',
    status: 'Live',
    entryKind: 'github-repo',
    sourceOwner: 'knotiqueoffic-max',
    repoFullName: 'knotiqueoffic-max/nsfb-9108',
    repositoryUrl: 'https://github.com/knotiqueoffic-max/nsfb-9108',
    previewUrl: 'https://knotiquebusinessmanager.netlify.app/',
    previewAvailable: true,
    previewNote: 'The frontend is listed on Netlify; API requests are proxied to a separate Render service.',
    pushedAt: '2026-12-01T06:16:05Z',
    thumbnail: '/images/projects/knotique-manager.svg',
    image: '/images/projects/knotique-manager.svg',
    imageAlt:
      'Architecture schematic of Knotique Business Manager showing Orders, Production, Materials, Workers, Analytics, and Reports modules',
    secondaryImage: '/images/projects/wildflower-bouquet.svg',
    secondaryLabel: 'Artisanal Crochet Product Domain',
    identityCaption:
      'React and Express application with SQLite/Knex, role-based workspaces, and a listed Netlify frontend.',
    accentColor: '#34D399',
    featured: true,
    isFeatured: true,
    featuredOrder: 1,
    layoutVariant: 'spread-2',
    tags: ['Business Software', 'Operations Portal', 'Inventory & BOM', 'CSV Imports'],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite', 'Netlify'],
    liveDeployment: {
      provider: 'Netlify',
      url: 'https://knotiquebusinessmanager.netlify.app/',
      label: 'Live Preview',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Artisanal crochet operations require connecting raw yarn consumption, artisan labor logs, and multi-marketplace order sheets in one accurate costing workflow.',
      solution:
        'Built an authenticated portal covering Orders, Production, Analytics, Materials, Workers, and Reports with automatic CSV format recognition, JWT/bcrypt auth, Excel import/export, and PDFKit packing slips.',
      sustainabilityAspect:
        'The project makes material and production records visible; no measured waste or cost reduction is published.',
      keyHighlights: [
        'The repository documents a Netlify frontend and a Render API proxy',
        'Auto-detects CSV column schemas for Flipkart, Meesho, Amazon, Etsy, and Myntra',
        'BOM recipe costing, Zustand + React Query state, JWT auth, PDFKit packing slips, and xlsx exports',
      ],
    },
    showcase: {
      projectNumber: '01',
      subtitle: 'Operations software for handmade craft commerce',
      shortDescription:
        'A public codebase and listed Netlify frontend for production, materials, costing, payouts, and marketplace orders.',
      overviewHeading: 'A workflow for small-batch production',
      overviewParagraphs: [
        'The repository describes an operations app for a handmade crochet business, with product recipes, material records, production entries, and marketplace orders.',
        'Its documented stack pairs React 18 and Vite with Node.js, Express, and SQLite through Knex. The Netlify configuration proxies API requests to a separate backend service.',
      ],
      contextHeading: 'Problem and scope',
      contextLead:
        'Keep production and order records connected to the costs they affect.',
      contextParagraphs: [
        'The README lists CSV imports for several marketplaces, product recipes, production logging, material tracking, and payout calculations.',
        'This summary describes features documented in the public repository; it does not report real-world use or outcomes.',
      ],
      approachHeading: 'Documented modules',
      approachIntro:
        'The repository describes these operations and access patterns.',
      approachPillars: [
        {
          index: '01',
          title: 'Multi-Platform Order Ingestion',
          body: 'Auto-detects CSV schemas from Flipkart, Meesho, Amazon, Etsy, and Myntra, skips duplicates, and generates PDFKit packing slips.',
        },
        {
          index: '02',
          title: 'Production, BOM & Payouts',
          body: 'Logs daily artisan production entries, deducts raw yarn/materials using BOM recipes, and tracks worker wage calculations.',
        },
        {
          index: '03',
          title: 'Role-Based Workspaces',
          body: 'Supports Admin, Vendor, and Sub-Vendor accounts backed by JWT, bcrypt, SQLite via Knex.js (swappable to PostgreSQL), and xlsx tooling.',
        },
      ],
      galleryHeading: 'Portal Schematic & Context',
      galleryItems: [
        {
          label: 'Portal Modules',
          caption: 'Overview schematic of the six core workspace modules in Knotique Business Manager.',
          aspect: 'wide',
          src: '/images/projects/knotique-manager.svg',
        },
        {
          label: 'Product Domain',
          caption: 'Handmade crochet domain motivating BOM costing and workshop tracking.',
          aspect: 'square',
          src: '/images/projects/wildflower-bouquet.svg',
        },
      ],
      additionalHeading: 'Status and limits',
      additionalQuote:
        'The listed frontend and the API service are separate deployments.',
      additionalNotes: [
        'The portfolio has a preview link for the Netlify frontend. Backend availability depends on the separate Render service.',
        'The project materials do not document customer adoption, revenue, or measured operational outcomes.',
      ],
      externalLink: {
        url: 'https://knotiquebusinessmanager.netlify.app/',
        label: 'Live Preview',
      },
    },
    isVisible: true,
  },
  {
    id: 'yourvideo-adag-e',
    index: '02',
    name: 'YourVideo (AdAg-E)',
    tagline: 'Control plane and client tools for real-time audio and video',
    description:
      'A public monorepo for a real-time audio and video platform. Its documented components include a FastAPI control plane, LiveKit Cloud transport, a TypeScript SDK, a React console, a playground, and an optional AI runtime.',
    shortDescription:
      'FastAPI control plane, TypeScript SDK, and React console for LiveKit-powered rooms.',
    problemOrOpportunity:
      'Building multi-tenant real-time audio/video apps requires clean separation between authentication, room permissions, token minting, usage metering, webhooks, and the underlying WebRTC SFU transport.',
    contribution:
      'The repository separates control-plane/, sdk/, frontend/, playground/, and optional ai-runtime/ packages. Its status document records local test and build checks.',
    category: 'Web Development',
    status: 'In Development',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/AdAg-E',
    repositoryUrl: 'https://github.com/Itisnotme9108/AdAg-E',
    previewAvailable: false,
    previewNote: 'Local/Docker development stack — no public hosted frontend URL yet.',
    pushedAt: '2026-12-20T09:01:24Z',
    thumbnail: '/images/projects/yourvideo-adage.svg',
    image: '/images/projects/yourvideo-adage.svg',
    imageAlt:
      'Architecture schematic for YourVideo (AdAg-E) showing Client SDK, FastAPI Control Plane, LiveKit Cloud SFU, Console, Playground, and AI Runtime',
    identityCaption:
      'Monorepo in active development: FastAPI control plane, LiveKit Cloud SDK integration, React 19 console, and developer playground.',
    accentColor: '#38BDF8',
    featured: true,
    isFeatured: true,
    featuredOrder: 2,
    layoutVariant: 'spread-1',
    tags: ['Real-Time A/V', 'Developer Platform', 'WebRTC / LiveKit', 'Monorepo'],
    technologies: ['TypeScript', 'Python', 'FastAPI', 'React', 'Vite', 'Tailwind CSS', 'Docker'],
    caseStudy: {
      challenge:
        'Keeping media transport decoupled from developer account auth, API key scopes, billing quotas, participant revocation, and webhook signatures.',
      solution:
        'Separated concerns cleanly: FastAPI + PostgreSQL + Redis handle the control plane without carrying media streams; LiveKit Cloud handles WebRTC transport via official Python and TypeScript SDKs.',
      keyHighlights: [
        'Verified local checks in STATUS.md: Control Plane pytest (21 passed, 1 skipped), AI Agents (3 passed), AI Runtime (10 passed)',
        'SDK (@yourvideo/client-sdk), Developer Console (frontend/), and Playground builds pass TypeScript checks',
        'Mock provider supports offline local tests; live media requires configuring LiveKit Cloud credentials',
      ],
    },
    showcase: {
      projectNumber: '02',
      subtitle: 'Control plane, SDK, and console for real-time audio and video',
      shortDescription:
        'A public repository documenting a FastAPI control plane, LiveKit Cloud transport, TypeScript SDK, React console, and optional AI runtime.',
      overviewHeading: 'Clean Separation of Control Plane & Media Transport',
      overviewParagraphs: [
        'YourVideo isolates multi-tenant developer accounts, API keys, room lifecycles, least-privilege token minting, bans, signed outbound webhooks, usage metering, and audit logs inside control-plane/ (Python + FastAPI + PostgreSQL + Redis).',
        'Actual WebRTC SFU transport, ICE/STUN/TURN, simulcast, and DTLS-SRTP encryption are delegated exclusively to LiveKit Cloud via livekit-api and livekit-client. Legacy mediasoup media-plane/ code is marked deprecated in the repo.',
      ],
      contextHeading: 'Current implementation status',
      contextLead:
        'The repository records local checks with mocked adapters; its live cloud tests need credentials.',
      contextParagraphs: [
        'According to STATUS.md (dated 2026-12-19), backend pytest suites, AI runtime tests, SDK tests (4/4), Developer Console build (2,094 modules), and Playground build pass locally on Windows.',
        'Real LiveKit Cloud integration tests are skipped in the repo because LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET are not configured in that test environment.',
      ],
      approachHeading: 'Platform Components',
      approachIntro:
        'Five modular packages organized for independent development and testing.',
      approachPillars: [
        {
          index: '01',
          title: 'FastAPI Control Plane',
          body: 'Owns tenant auth, API keys, room state, least-privilege LiveKit token minting, webhooks, billing plans, and reconciliation.',
        },
        {
          index: '02',
          title: 'Typed Client SDK',
          body: '@yourvideo/client-sdk wraps livekit-client for joining rooms, audio/video/screen-share controls, device switching, and reconnection.',
        },
        {
          index: '03',
          title: 'Console, Playground & AI Runtime',
          body: 'React 19 + Vite apps for managing keys/rooms/diagnostics and testing live rooms, plus an optional isolated ai-runtime/ service.',
        },
      ],
      galleryHeading: 'Architecture Schematic',
      galleryItems: [
        {
          label: 'YourVideo Topology',
          caption: 'Separation between control plane, LiveKit Cloud media plane, SDK, and React 19 UI packages.',
          aspect: 'wide',
          src: '/images/projects/yourvideo-adage.svg',
        },
      ],
      additionalHeading: 'Scope and preview status',
      additionalQuote:
        'Live audio and video depend on a configured LiveKit Cloud account.',
      additionalNotes: [
        'Runs locally via Windows PowerShell scripts or docker compose up --build (ports 8000, 5173, 5174).',
        'No public hosted frontend deployment exists yet; live media tests require external LiveKit Cloud keys.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Local/Docker Platform (No Public URL)',
    },
    isVisible: true,
  },
  {
    id: 'literate-guacamole',
    index: '03',
    name: 'Editorial Resort (Literate Guacamole)',
    tagline: 'Static storefront prototype for crochet swimwear and resortwear',
    description:
      'A deployed static storefront prototype using HTML, CSS, and JavaScript. The repository documents separate top and bottom sizing, product details, collection filters, a local cart, and a custom fit inquiry.',
    shortDescription:
      'Static storefront prototype with separate sizing for two-piece sets and a fit inquiry.',
    problemOrOpportunity:
      'Two-piece swimwear uses separate top and bottom sizes, which a single-size selector does not represent.',
    contribution:
      'The public repository contains a semantic HTML, CSS, and JavaScript storefront with independent sizing controls, a localStorage cart, and a Vercel preview.',
    category: 'E-commerce',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/bookish-invention',
    repositoryUrl: 'https://github.com/Itisnotme9108/bookish-invention',
    previewUrl: 'https://literate-guacamole-rho.vercel.app/',
    previewAvailable: true,
    previewNote: 'A Vercel preview is listed for this storefront prototype.',
    pushedAt: '2026-09-02T18:06:36Z',
    thumbnail: '/images/projects/literate-guacamole.png',
    image: '/images/projects/literate-guacamole.png',
    imageAlt:
      'Handcrafted cream crochet resortwear visual for Editorial Resort (bookish-invention)',
    accentColor: '#A77BFF',
    featured: true,
    isFeatured: true,
    featuredOrder: 3,
    layoutVariant: 'spread-3',
    tags: ['E-Commerce UX', 'Static Storefront', 'Vanilla JavaScript', 'Bespoke Sizing'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    liveDeployment: {
      provider: 'Vercel',
      url: 'https://literate-guacamole-rho.vercel.app/',
      label: 'Live Preview',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Delivering an editorial storefront experience with dual-piece swimwear sizing and bespoke fitting forms using zero frontend framework overhead.',
      solution:
        'Built multi-page semantic HTML with vanilla JS modules for independent top/bottom size selection, quick-view product sheets, seasonal capsule filtering, and persistent localStorage cart state.',
      keyHighlights: [
        'Verified live at literate-guacamole-rho.vercel.app (matched aegean-crochet-dress.jpg asset in bookish-invention)',
        'Dual top and bottom sizing controls before enabling Add to Bag',
        'Custom measurement inquiry form with mailto: fallback and Stripe Payment Link hooks',
      ],
    },
    showcase: {
      projectNumber: '03',
      subtitle: 'A browser-native storefront prototype',
      shortDescription:
        'A public HTML, CSS, and JavaScript repository with a listed Vercel preview.',
      overviewHeading: 'Lightweight Editorial Commerce Engineering',
      overviewParagraphs: [
        'Editorial Resort is a static storefront prototype for crochet swimwear and resortwear, implemented with HTML, CSS, and browser JavaScript.',
        'The repository includes product and collection views, independent top and bottom sizing, and a local cart. It does not document customer orders or adoption.',
      ],
      contextHeading: 'Design & Functional Scope',
      contextLead:
        'Pairing editorial storytelling with practical sizing and fitting UX.',
      contextParagraphs: [
        'Two-piece swimwear creates sizing friction when tops and bottoms share a single size SKU. The Independent Sizing Engine requires choosing both top and bottom sizes before enabling Add to Bag.',
        'Note: bookish-invention README.md currently contains an unresolved git merge conflict marker header — noted honestly for repository cleanup.',
      ],
      approachHeading: 'Core Features',
      approachIntro:
        'Focused on semantic markup, tactile CSS, and minimal browser JS.',
      approachPillars: [
        {
          index: '01',
          title: 'Independent Sizing Engine',
          body: 'Separate top and bottom size selectors paired with lining, stretch, care, and turnaround details in Quick View.',
        },
        {
          index: '02',
          title: 'Seasonal Capsules & Bag',
          body: 'Filter by seasonal drops (e.g. Amalfi Coast ’26, Sienna Sunset) with persistent localStorage shopping bag state.',
        },
        {
          index: '03',
          title: 'Bespoke Fit Inquiry',
          body: 'Collects bust, underbust, waist, and hip measurements in inches with a structured mailto: fallback.',
        },
      ],
      additionalHeading: 'Project status',
      additionalQuote:
        'The site is a visual and interaction prototype, not evidence of an operating retail business.',
      additionalNotes: [
        'The public repository and preview are linked below.',
      ],
      externalLink: {
        url: 'https://literate-guacamole-rho.vercel.app/',
        label: 'Live Preview',
      },
    },
    isVisible: true,
  },
  {
    id: 'vitalis-frontend',
    index: '04',
    name: 'VITALIS Frontend',
    tagline: '3D anatomy and simulated telemetry interface prototype',
    description:
      'A React, TypeScript, and Three.js interface prototype that pairs BodyParts3D 4.0 anatomy with telemetry views and data-provenance labels. The repository documents 2,234 selectable meshes and 14 interface modules.',
    shortDescription:
      'A Three.js anatomy viewer alongside simulated telemetry interface studies.',
    problemOrOpportunity:
      'A dense monitoring interface needs to distinguish sample or simulated values from live sensor data and show their context clearly.',
    contribution:
      'The public repository documents a Three.js anatomy viewer, telemetry interface modules, a viewport compatibility gate, and validation scripts.',
    category: 'Experimental Projects',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/VITALIS-Frontend',
    repositoryUrl: 'https://github.com/Itisnotme9108/VITALIS-Frontend',
    previewAvailable: false,
    previewNote: 'Local WebGL engineering prototype — no public hosted deployment URL yet.',
    pushedAt: '2026-11-17T06:36:01Z',
    thumbnail: '/images/projects/vitalis-workstation.png',
    image: '/images/projects/vitalis-workstation.png',
    imageAlt:
      'VITALIS spaceflight physiological monitoring workstation concept visual',
    accentColor: '#38BDF8',
    featured: true,
    isFeatured: true,
    featuredOrder: 4,
    layoutVariant: 'spread-2',
    tags: ['3D Visualization', 'Three.js / WebGL', 'Telemetry UI', 'Data Provenance'],
    technologies: ['React', 'TypeScript', 'Three.js', 'Vite', 'Tailwind CSS', 'Vercel'],
    caseStudy: {
      challenge:
        'Presenting multi-system physiological charts alongside 3D anatomical structures without obscuring whether readings are simulated.',
      solution:
        'Integrated BodyParts3D 4.0 (2,234 selectable meshes, 3,432 named FMA concepts) with 14 interface modules, explicit provenance indicators, and pre-flight device compatibility checks.',
      keyHighlights: [
        'Includes npm run validate covering tsc, atlas mesh integrity, interaction geometry, compatibility heuristics, and Vite build',
        '15 biological systems with GPU-driven exploded inventory (0%–100%) and structure isolation',
        'Strictly a research and engineering visualization prototype — not clinical, surgical, or flight-certified software',
      ],
    },
    showcase: {
      projectNumber: '04',
      subtitle: '3D anatomy and simulated telemetry interface study',
      shortDescription:
        'A public React and Three.js prototype for anatomy exploration and telemetry interface studies.',
      overviewHeading: 'Engineering Visualization, Not Clinical Software',
      overviewParagraphs: [
        'VITALIS pairs the BodyParts3D 4.0 adult reference dataset with a telemetry interface. Project documentation describes 2,234 selectable meshes, 15 systems, and 14 interface modules.',
        'The interface includes provenance labels for data sources. Its telemetry examples are a software prototype, not validated health measurements.',
      ],
      contextHeading: 'Scope and safety',
      contextLead:
          'A software visualization prototype with no clinical validation or medical certification.',
      contextParagraphs: [
        'Simulated telemetry and reference models are explicitly kept separate from live clinical diagnostics. A built-in compatibility gate restricts heavy 3D downloads on constrained viewports.',
        'While vercel.json is present for Vite builds, no active public Vercel URL was listed or verified for this repository.',
      ],
      approachHeading: 'Prototype Pillars',
      approachIntro:
        'Workstation legibility, WebGL mesh inspection, and automated validation.',
      approachPillars: [
        {
          index: '01',
          title: '3D Reference Anatomy',
          body: 'Custom Three.js shaders handle per-part translation, visibility, cyan highlighting, structure isolation, and 0%–100% exploded inventory.',
        },
        {
          index: '02',
          title: '14 Telemetry Modules',
          body: 'Modular views covering Overview, Anatomy, Cardiovascular, Respiratory, Activity, Environmental, Medical History, and Mission views.',
        },
        {
          index: '03',
          title: 'Automated Validation Suite',
          body: 'Dedicated Node scripts check mesh buffers, concept mappings, exploded layout geometry, and compatibility gates prior to build.',
        },
      ],
      galleryHeading: 'VITALIS Visual Studies',
      galleryItems: [
        {
          label: 'Workstation Concept',
          caption: 'Mission console framing for the VITALIS interface study.',
          aspect: 'wide',
          src: '/images/projects/vitalis-workstation.png',
        },
        {
          label: 'Telemetry Layout',
          caption: 'Concept monitor study showing vitals and habitat indicators.',
          aspect: 'square',
          src: '/images/projects/vitalis-health-monitor.png',
        },
        {
          label: 'Mission Emblem',
          caption: 'Emblem graphic prepared for the VITALIS exploration.',
          aspect: 'wide',
          src: '/images/projects/vitalis-emblem.png',
        },
      ],
      additionalHeading: 'Dataset attribution and limits',
      additionalQuote:
        'This is an interface prototype, not a clinical monitoring product.',
      additionalNotes: [
        'Anatomy geometry & terminology derived from BodyParts3D 4.0 (© DBCLS, CC BY 4.0).',
        'Research and engineering visualization only — not intended for clinical diagnostic, surgical, or emergency operations.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Local Engineering Prototype',
    },
    isVisible: true,
  },

  // =========================================================================
  // Additional public repository entries
  // =========================================================================
  {
    id: 'legendary-meme',
    index: '05',
    name: 'Local Bulk Email Marketing Studio',
    tagline: 'Local-first email campaign and deliverability prototype',
    description:
      'A locally hosted FastAPI and SQLite application for email campaign workflows. Its README describes SMTP and optional Mailchimp adapters, contact imports, campaign queues, and DNS checks.',
    shortDescription:
      'Local FastAPI app for campaign workflows, SMTP adapters, and deliverability checks.',
    problemOrOpportunity:
      'The prototype explores local control over contact imports, campaign setup, and delivery checks without requiring a hosted campaign service.',
    contribution:
      'The public repository documents a FastAPI backend, SQLite storage, a browser interface, provider adapters, local startup scripts, and tests using mocked services.',
    category: 'Business Applications',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/legendary-meme',
    repositoryUrl: 'https://github.com/Itisnotme9108/legendary-meme',
    previewAvailable: false,
    previewNote: 'Binds locally to 127.0.0.1:8000 via run.bat — no public web deployment.',
    pushedAt: '2026-12-25T19:27:24Z',
    thumbnail: '/images/projects/email-studio.svg',
    image: '/images/projects/email-studio.svg',
    imageAlt:
      'Architecture schematic of Local Bulk Email Marketing Studio showing FastAPI, SQLite, Local SMTP, Mailchimp adapter, and DNS diagnostics',
    accentColor: '#A77BFF',
    featured: false,
    isFeatured: false,
    tags: ['Email Tooling', 'Local-First', 'Deliverability', 'Automation'],
    technologies: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'HTML5', 'CSS3'],
    caseStudy: {
      challenge:
        'Combining safe rate-limited SMTP sending, bounce suppression, merge-tag personalization, and DNS authentication checks in a zero-Docker local tool.',
      solution:
        'Engineered a FastAPI + SQLAlchemy backend with persistent asyncio workers, AES-256-GCM encrypted credentials, RFC 8058 unsubscribe headers, and mocked SMTP/Mailchimp pytest coverage.',
      keyHighlights: [
        '15 SQLite tables (WAL + foreign keys), 11 responsive HTML/CSS/JS pages using Quill.js and Chart.js',
        'Checks SPF, DKIM, DMARC, sender alignment, and content diagnostics with hard-bounce auto-suppression',
        'Explicitly documents limitations: SMTP 250 OK != inbox placement; requires user-supplied SMTP/Mailchimp credentials',
      ],
    },
    showcase: {
      projectNumber: '05',
      subtitle: 'A local app for email campaign workflows',
      shortDescription:
        'A public Python and FastAPI repository designed to run locally on Windows.',
      overviewHeading: 'Local Control Over Campaigns & Deliverability',
      overviewParagraphs: [
        'Local Bulk Email Marketing Studio unifies two independent sending adapters — local SMTP (Hostinger, Gmail, or compatible servers) and optional Mailchimp Marketing API — inside one local FastAPI application.',
        'It handles CSV/XLSX contact imports, merge tags with fallbacks, XSS-sanitized desktop/mobile previews, campaign snapshots, hourly/daily quotas, exponential backoff on 4xx errors, and immediate pause on 535 auth failures.',
      ],
      contextHeading: 'Security & Testing Hygiene',
      contextLead:
        'The repository documents mocked tests and local execution; no public hosted preview is listed.',
      contextParagraphs: [
        'Credentials are encrypted with AES-256-GCM, logs redact sensitive values, and account rotation to bypass provider limits is intentionally forbidden.',
        'Automated pytest tests run against temporary SQLite databases, a loopback mock SMTP server, and mocked MailchimpClient responses.',
      ],
      approachHeading: 'Key Architectural Layers',
      approachIntro:
        'Clean modular separation across backend/, frontend/, workers/, and tests/.',
      approachPillars: [
        {
          index: '01',
          title: 'Provider Adapters',
          body: 'Unified interface supporting local SMTP infrastructure and optional Mailchimp Marketing API SDK.',
        },
        {
          index: '02',
          title: 'Deliverability & Suppression',
          body: 'Inspects SPF/DKIM/DMARC records, flags risky content patterns, and enforces global unsubscribe/hard-bounce suppressions.',
        },
        {
          index: '03',
          title: 'One-Click Local Runtime',
          body: 'run.bat provisions Python .venv, dependencies, SQLite schema, and launches FastAPI locally without Docker.',
        },
      ],
      additionalHeading: 'Known Limitations',
      additionalQuote:
        'SMTP acceptance does not confirm inbox delivery.',
      additionalNotes: [
        'No public live preview exists because the app intentionally binds to 127.0.0.1:8000.',
        'External unsubscribe links require configuring a public HTTPS reverse proxy in Settings.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Local Desktop/Web App (127.0.0.1:8000)',
    },
    isVisible: true,
  },
  {
    id: 'human-atlas-vitalis-fork',
    index: '06',
    name: 'Human Atlas (VITALIS 3D Fork)',
    tagline: 'Open-source anatomy viewer fork used as a VITALIS reference',
    description:
      'A public fork of ashemag/human-atlas, kept as a reference for VITALIS. The upstream viewer uses React, Three.js, and BodyParts3D 4.0 anatomy data.',
    shortDescription:
      'A credited fork of an open-source BodyParts3D viewer.',
    problemOrOpportunity:
      'Building a 3D biomedical telemetry console benefits from evaluating and integrating proven open-source BodyParts3D WebGL geometry loading, search, and exploded-view mechanics.',
    contribution:
      'This repository is a fork of ashemag/human-atlas. Its README credits the upstream project and BodyParts3D 4.0 dataset.',
    category: 'Experimental Projects',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/human-atlas-components-for-the-VITALIS',
    repositoryUrl: 'https://github.com/Itisnotme9108/human-atlas-components-for-the-VITALIS',
    previewAvailable: false,
    previewNote:
      'No hosted preview is listed here; see the public repository for source and local setup.',
    isFork: true,
    forkParent: 'ashemag/human-atlas',
    pushedAt: '2026-09-06T23:35:06Z',
    thumbnail: '/images/projects/human-atlas-fork.svg',
    image: '/images/projects/human-atlas-fork.svg',
    imageAlt:
      'Orbital mesh schematic for Human Atlas 3D Anatomy Explorer fork of ashemag/human-atlas',
    accentColor: '#FBBF24',
    featured: false,
    isFeatured: false,
    tags: ['Open-Source Fork', '3D Anatomy', 'Three.js', 'Reference Base'],
    technologies: ['TypeScript', 'React', 'Three.js', 'Vite', 'Tailwind CSS'],
    caseStudy: {
      challenge:
        'Clearly crediting upstream open-source work while documenting how the BodyParts3D viewer informs the VITALIS prototype.',
      solution:
        'Maintained as an explicit public fork of ashemag/human-atlas with MIT code attribution and BodyParts3D 4.0 CC BY 4.0 dataset attribution.',
      keyHighlights: [
        'Explicitly attributed as a fork of ashemag/human-atlas — not claimed as original solo code',
        '2,234 individually selectable meshes across 15 anatomical systems and 3,432 named concepts',
        'This portfolio links to the public fork; no hosted preview is linked here',
      ],
    },
    showcase: {
      projectNumber: '06',
      subtitle: 'Fork of ashemag/human-atlas (Reference Component Repository)',
      shortDescription:
        'Public fork of ashemag/human-atlas retained as an anatomy-viewer reference for VITALIS.',
      overviewHeading: 'Upstream Attribution & Component Reference',
      overviewParagraphs: [
        'This repository is a public fork of ashemag/human-atlas (MIT License), preserved under Itisnotme9108 to study and supply interactive BodyParts3D 4.0 anatomy viewer components for VITALIS.',
        'It supports orbiting, zooming, toggling 15 systems, skeleton/organ presets, exploded inventory layout, and structure isolation across 2,234 selectable meshes.',
      ],
      contextHeading: 'Attribution and scope',
      contextLead:
        'This entry is a fork and reference repository, not a claim of wholly original code.',
      contextParagraphs: [
        'The README credits the upstream repository and the BodyParts3D dataset. No live preview is linked from this portfolio.',
      ],
      approachHeading: 'Repository Highlights',
      approachIntro: 'Core capabilities from the forked upstream explorer.',
      approachPillars: [
        {
          index: '01',
          title: 'Selectable WebGL Anatomy',
          body: 'Orbit, zoom, isolate, and inspect 2,234 adult male BodyParts3D 4.0 meshes.',
        },
        {
          index: '02',
          title: 'Search & System Layers',
          body: 'Toggle 15 biological systems and search 3,432 named concepts and source identifiers.',
        },
        {
          index: '03',
          title: 'Transparent Attribution',
          body: 'Upstream creator ashemag/human-atlas and DBCLS CC BY 4.0 dataset are credited directly.',
        },
      ],
      additionalHeading: 'Source notes',
      additionalQuote:
        'Upstream attribution is part of the project description.',
      additionalNotes: [
        'Forked from https://github.com/ashemag/human-atlas.',
        'Requires Node.js 22.13+ to run locally via npm ci && npm run dev.',
      ],
      externalLink: null,
      statusNote: 'No hosted preview listed',
    },
    isVisible: true,
  },
  {
    id: 'ekaiva-sutram',
    index: '07',
    name: 'Ekaiva Sutram (Editorial Resort Variant)',
    tagline: 'Public Storefront Codebase Variant (Handmade Crochet Swimwear)',
    description:
      'A public HTML5, CSS3, and vanilla JavaScript repository containing the Editorial Resort handmade crochet swimwear storefront codebase — matching bookish-invention except omitting .gitignore and one product image asset.',
    shortDescription:
      'Editorial Resort swimwear storefront repository variant; listed Vercel URL currently returns 404.',
    problemOrOpportunity:
      'Maintaining a distinct public repository snapshot for the Editorial Resort artisanal swimwear storefront under the Ekaiva-Sutram repository name.',
    contribution:
      'Published the 67-file HTML/CSS/JS storefront repository (Itisnotme9108/Ekaiva-Sutram) including independent sizing, capsule filtering, Quick View, and bespoke fit form.',
    category: 'E-commerce',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/Ekaiva-Sutram',
    repositoryUrl: 'https://github.com/Itisnotme9108/Ekaiva-Sutram',
    previewAvailable: false,
    futurePreviewUrl: 'https://ekaiva-sutram.vercel.app',
    previewNote:
      'Listed homepage (ekaiva-sutram.vercel.app) returned HTTP 404 during audit; kept as Preview Coming Soon.',
    pushedAt: '2026-09-02T06:42:31Z',
    thumbnail: '',
    image: '',
    imageAlt: 'Ekaiva Sutram storefront repository card',
    accentColor: '#A77BFF',
    featured: false,
    isFeatured: false,
    tags: ['Storefront Variant', 'Handmade Swimwear', 'Static Site'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    caseStudy: {
      challenge:
        'Keeping repository metadata accurate when multiple repos share the same storefront codebase and one listed deployment returns 404.',
      solution:
        'Listed transparently as its own verified public repository without linking to a broken 404 preview URL or conflating it with bookish-invention’s active Vercel deployment.',
      keyHighlights: [
        '67 files matching bookish-invention index.html byte-for-byte (26,135 chars)',
        'Omits .gitignore and assets/images/aegean-crochet-dress.jpg present in bookish-invention',
        'GitHub homepage https://ekaiva-sutram.vercel.app returned HTTP 404 during 2026-12-26 audit',
      ],
    },
    showcase: {
      projectNumber: '07',
      subtitle: 'Editorial Resort Storefront Snapshot Repository',
      shortDescription:
        'Public repository Itisnotme9108/Ekaiva-Sutram — mirrors the pure HTML/CSS/JS Editorial Resort swimwear storefront files.',
      overviewHeading: 'Verified Relationship to bookish-invention',
      overviewParagraphs: [
        'Direct file-tree comparison shows Ekaiva-Sutram (67 files) shares identical index.html and README content with bookish-invention (69 files), differing only by the absence of .gitignore and assets/images/aegean-crochet-dress.jpg.',
        'It features the same Independent Sizing Engine, Quick View details, seasonal capsule filters, custom swim fit inquiry form, and localStorage cart.',
      ],
      contextHeading: 'Deployment Status Check',
      contextLead:
        'GitHub lists https://ekaiva-sutram.vercel.app, which returned HTTP 404 Not Found during verification.',
      contextParagraphs: [
        'Rather than sending visitors to a dead 404 link or wrongly attributing bookish-invention’s live URL to this repo, Live Preview is set to Coming Soon.',
      ],
      approachHeading: 'Storefront Capabilities',
      approachIntro: 'Shared features documented in the repository README.',
      approachPillars: [
        {
          index: '01',
          title: 'Dual Sizing & Quick View',
          body: 'Independent top/bottom sizing controls plus lining, stretch, care, and turnaround notices.',
        },
        {
          index: '02',
          title: 'Seasonal Collections',
          body: 'Filter handmade crochet swimwear by seasonal capsule drops.',
        },
        {
          index: '03',
          title: 'Cart & Fit Inquiry',
          body: 'localStorage bag persistence and custom measurement inquiry form with mailto: fallback.',
        },
      ],
      additionalHeading: 'Audit Notes',
      additionalQuote:
        '“Every public repo is listed honestly with its actual live-check status.”',
      additionalNotes: [
        'See bookish-invention for the active Vercel deployment at literate-guacamole-rho.vercel.app.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Listed URL returned HTTP 404 during audit',
    },
    isVisible: false,
  },
  {
    id: 'swaflibs-character-design',
    index: '08',
    name: 'SWAFlibs — Anime Eye Canvas Sketch',
    tagline: 'Canvas 2D eye and eyebrow sketch prototype',
    description:
      'A React and Vite sketch using Canvas 2D to draw a mirrored pair of anime-style eyes and eyebrows with Bézier curves.',
    shortDescription:
      'A small Canvas 2D character drawing experiment.',
    problemOrOpportunity:
      'The sketch explores drawing a character detail with browser-native vector paths instead of a static image.',
    contribution:
      'The linked repository contains a React/Vite project and a Canvas 2D sketch with mirrored strokes.',
    category: 'Web Development',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'knotiqueoffic-max',
    repoFullName: 'knotiqueoffic-max/SWAFlibs-Character-design',
    repositoryUrl: 'https://github.com/knotiqueoffic-max/SWAFlibs-Character-design',
    previewAvailable: false,
    previewNote: 'Early Canvas 2D sketch prototype — no public hosted demo URL.',
    pushedAt: '2026-10-28T22:13:26Z',
    thumbnail: '/images/projects/swaf-character.svg',
    image: '/images/projects/swaf-character.svg',
    imageAlt:
      'Illustrative wireframe character sketch graphic for SWAFlibs-Character-design',
    accentColor: '#347DFF',
    featured: false,
    isFeatured: false,
    tags: ['Creative Coding', 'HTML5 Canvas', 'Character Design', 'Procedural 2D'],
    technologies: ['HTML5', 'TypeScript', 'CSS3', 'React', 'Vite', 'Tailwind CSS'],
    caseStudy: {
      challenge:
        'Drawing balanced, expressive character features cleanly across high-DPI displays using pure Canvas 2D path geometry.',
      solution:
        'Combined cubic Bézier upper/lower eyebrow contours, quadratic interior hair strokes, symmetrical midline mirroring (X = 400), and devicePixelRatio canvas scaling.',
      keyHighlights: [
        'Verified repository metadata.json title: "Anime Eye Canvas Sketch"',
        'src/App.tsx is currently a minimal empty wrapper; primary Canvas 2D drawing logic lives in index.html',
        '10-file early prototype — accurately scoped without overstating as a finished animation library',
      ],
    },
    showcase: {
      projectNumber: '08',
      subtitle: 'SWAFlibs Character Design — Procedural Canvas 2D Study',
      shortDescription:
        'Public repository knotiqueoffic-max/SWAFlibs-Character-design — a delicate procedural anime eye and eyebrow sketch drawn on HTML5 Canvas 2D.',
      overviewHeading: 'Code in the repository',
      overviewParagraphs: [
        'Based directly on the repository’s metadata.json and index.html, this prototype renders an anime-style eye pair and tapered eyebrows using layered dark-gray cubic Bézier strokes mirrored cleanly across the midline (X = 400).',
        'While package.json includes React 19, Vite 8, Tailwind CSS 4, Express, Motion, and @google/genai scaffolding, src/App.tsx is currently empty and the active rendering runs directly in index.html.',
      ],
      contextHeading: 'Honest Scope Note',
      contextLead:
        'An early character-design sketch prototype — not yet a packaged npm animation library.',
      contextParagraphs: [
        'Description updated strictly from inspected repository files rather than aspirational product copy.',
      ],
      approachHeading: 'Technical Details',
      approachIntro: 'Pure Canvas 2D geometry inside a Vite/TypeScript project.',
      approachPillars: [
        {
          index: '01',
          title: 'Bézier Contours',
          body: 'Constructs upper and lower tapered eyebrow curves plus quadratic interior hair strokes.',
        },
        {
          index: '02',
          title: 'Midline Mirroring',
          body: 'Generates the symmetrical left eye dynamically from the right eye configuration across X = 400.',
        },
        {
          index: '03',
          title: 'High-DPI Rendering',
          body: 'Scales the 800×800 logical canvas by window.devicePixelRatio for sharp strokes on retina displays.',
        },
      ],
      additionalHeading: 'Current scope',
      additionalQuote:
        'This is a sketch prototype, not a packaged animation library.',
      additionalNotes: [
        'No public demo deployment exists yet; open the repository on GitHub to inspect index.html.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Canvas Sketch Prototype',
    },
    isVisible: true,
  },
  {
    id: 'talkie-project',
    index: '09',
    name: 'Talkie AI Chat Prototype',
    tagline: 'Single-file profile and chat interface experiment',
    description:
      'A standalone HTML interface experiment with a profile card, like and skip controls, a chat panel, and browser-stored conversation history.',
    shortDescription:
      'A single-file browser experiment pairing profile cards with a chat panel.',
    problemOrOpportunity:
      'A single HTML file makes it possible to explore profile browsing and chat state without a build setup.',
    contribution:
      'The public repository contains a minimal README and a standalone HTML interface experiment.',
    category: 'Artificial Intelligence',
    status: 'Prototype',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/Talkie-project',
    repositoryUrl: 'https://github.com/Itisnotme9108/Talkie-project',
    previewAvailable: false,
    previewNote: 'Single local HTML experiment file — no public hosted deployment.',
    pushedAt: '2026-03-09T03:01:47Z',
    thumbnail: '/images/projects/talkie-chat.svg',
    image: '/images/projects/talkie-chat.svg',
    imageAlt:
      'Conceptual vector illustration of a profile card connected to a chat panel for the Talkie browser UI experiment; not a product screenshot',
    accentColor: '#A77BFF',
    featured: false,
    isFeatured: false,
    tags: ['Chat UI', 'Single-File HTML', 'Experiment'],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    caseStudy: {
      challenge:
        'Prototyping a two-pane character card and chat interface without setting up build tools or backend services.',
      solution:
        'The interface description covers styling, profile actions, localStorage history, and error feedback in a single HTML file.',
      keyHighlights: [
        'Standalone HTML experiment in a small public repository; no bundler required',
        'Client-side localStorage persistence for conversation state',
        'Early standalone UI experiment — not a production service',
      ],
    },
    showcase: {
      projectNumber: '09',
      subtitle: 'A split-panel chat interface experiment',
      shortDescription:
        'A public repository for a single-file HTML/CSS/JS profile and chat prototype.',
      overviewHeading: 'What Is in the Repository',
      overviewParagraphs: [
        'The repository is described as a small browser experiment pairing a profile card and Like/Next controls with a chat panel.',
        'Conversation history is saved locally in localStorage under talkie_kb, with client-side helper functions for text/status/image message display and error messaging.',
      ],
      contextHeading: 'Honest Scope Note',
      contextLead:
        'A lightweight UI prototype with no hosted backend or live deployment listed.',
      contextParagraphs: [
        'The page includes an explicit UI disclaimer restricting fictional character profiles and keeping content non-explicit; it is presented here strictly as a neutral early frontend experiment.',
      ],
      approachHeading: 'Inspected Elements',
      approachIntro: 'Interface details described for this single-file experiment.',
      approachPillars: [
        {
          index: '01',
          title: 'Split-Panel Layout',
          body: '40/60 card layout combining profile browsing controls with a chat message panel.',
        },
        {
          index: '02',
          title: 'Local Persistence',
          body: 'Stores chat records in browser localStorage with aria-live error feedback.',
        },
        {
          index: '03',
          title: 'Async Fetch Helper',
          body: 'Includes fetchWithTimeout utility for handling external request timeouts cleanly.',
        },
      ],
      additionalHeading: 'Status Note',
      additionalQuote: '“Early single-file prototypes remain useful snapshots of iteration speed.”',
      additionalNotes: [
        'No backend or live frontend deployment is configured for this repository.',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Standalone HTML Experiment',
    },
    isVisible: true,
  },
  {
    id: 'cautious-giggle',
    index: '10',
    name: 'cautious-giggle',
    tagline: 'Initialized Public Repository (Awaiting Source Code)',
    description:
      'An initialized empty public GitHub repository under Itisnotme9108 with no commits, files, README, or description pushed yet. Included transparently for full public repository coverage.',
    shortDescription:
      'Empty initialized public repository under Itisnotme9108 awaiting code and documentation.',
    problemOrOpportunity:
      'Placeholder repository created on 2026-12-08; specific project scope cannot be verified until source code or a README is pushed.',
    contribution:
      'Repository initialized on GitHub under Itisnotme9108 (0 KB, no commits as of 2026-12-26).',
    category: 'Experimental Projects',
    status: 'Placeholder',
    entryKind: 'github-repo',
    sourceOwner: 'Itisnotme9108',
    repoFullName: 'Itisnotme9108/cautious-giggle',
    repositoryUrl: 'https://github.com/Itisnotme9108/cautious-giggle',
    previewAvailable: false,
    previewNote: 'Repository is currently empty — no code or deployment available.',
    pushedAt: '2026-12-08T15:39:41Z',
    thumbnail: '',
    image: '',
    imageAlt: 'Empty repository placeholder card for cautious-giggle',
    accentColor: '#9198AD',
    featured: false,
    isFeatured: false,
    tags: ['Empty Repo', 'Placeholder'],
    technologies: ['GitHub'],
    caseStudy: {
      challenge: 'No source files or documentation exist in this repository yet.',
      solution:
        'Listed neutrally without inventing features, stack, or purpose, ready to be updated once code is pushed.',
      keyHighlights: [
        'Verified public visibility on GitHub API (size: 0 KB, no commits)',
        'Created and last pushed: 2026-12-08',
        'Awaiting README and initial implementation',
      ],
    },
    showcase: {
      projectNumber: '10',
      subtitle: 'Empty Public Repository Under Itisnotme9108',
      shortDescription:
        'No commits, source files, or description exist yet on Itisnotme9108/cautious-giggle.',
      overviewHeading: 'Verified Metadata Only',
      overviewParagraphs: [
        'During the 2026-12-26 GitHub audit, cautious-giggle returned size 0 KB and HTTP 409 (Git Repository is empty) when requesting its file tree.',
        'It is included here so every eligible public repository across the five audited sources is accounted for without fabricated descriptions.',
      ],
      contextHeading: 'Pending Information',
      contextLead: 'Details will be updated once commits and a README are added.',
      contextParagraphs: [
        'No language, framework, problem statement, or preview URL can be verified yet.',
      ],
      approachHeading: 'Audit Summary',
      approachIntro: 'Facts verified via GitHub REST API.',
      approachPillars: [
        { index: '01', title: 'Visibility', body: 'Public repository under Itisnotme9108.' },
        { index: '02', title: 'Contents', body: '0 KB — no commits or README found.' },
        { index: '03', title: 'Next Step', body: 'Add project files and documentation when work begins.' },
      ],
      additionalHeading: 'Audit Note',
      additionalQuote: '“Never fabricate functionality for an empty repository.”',
      additionalNotes: ['Canonical URL: https://github.com/Itisnotme9108/cautious-giggle'],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Empty Repository',
    },
    isVisible: false,
  },
  {
    id: 'upgraded-meme',
    index: '11',
    name: 'upgraded-meme',
    tagline: 'Initialized Public Repository — "it\'s for lead"',
    description:
      'An initialized public GitHub repository under bhamardiwalamadhav9108-wq with the repository description "it\'s for lead". No commits, source files, or README have been pushed yet.',
    shortDescription:
      'Empty public repository ("it\'s for lead") under bhamardiwalamadhav9108-wq awaiting files.',
    problemOrOpportunity:
      'GitHub description notes "it\'s for lead", suggesting a placeholder for lead-related work; no implementation details can be verified until files are committed.',
    contribution:
      'Repository initialized on GitHub under bhamardiwalamadhav9108-wq (0 KB, no commits as of 2026-12-26).',
    category: 'Experimental Projects',
    status: 'Placeholder',
    entryKind: 'github-repo',
    sourceOwner: 'bhamardiwalamadhav9108-wq',
    repoFullName: 'bhamardiwalamadhav9108-wq/upgraded-meme',
    repositoryUrl: 'https://github.com/bhamardiwalamadhav9108-wq/upgraded-meme',
    previewAvailable: false,
    previewNote: 'Repository is currently empty — no code or deployment available.',
    pushedAt: '2026-12-03T06:12:13Z',
    thumbnail: '',
    image: '',
    imageAlt: 'Empty repository placeholder card for upgraded-meme',
    accentColor: '#9198AD',
    featured: false,
    isFeatured: false,
    tags: ['Empty Repo', 'Placeholder'],
    technologies: ['GitHub'],
    caseStudy: {
      challenge: 'No source files or README exist in this repository yet.',
      solution:
        'Included transparently using only verified GitHub metadata (description: "it\'s for lead").',
      keyHighlights: [
        'Verified public visibility under bhamardiwalamadhav9108-wq (size: 0 KB, no commits)',
        'Repository description: "it\'s for lead"',
        'Created and last pushed: 2026-12-03',
      ],
    },
    showcase: {
      projectNumber: '11',
      subtitle: 'Empty Public Repository Under bhamardiwalamadhav9108-wq',
      shortDescription:
        'Public repository carrying description "it\'s for lead" with no commits or files pushed yet.',
      overviewHeading: 'Verified Metadata Only',
      overviewParagraphs: [
        'During the 2026-12-26 GitHub audit, upgraded-meme returned size 0 KB and HTTP 409 (Git Repository is empty) when requesting its file tree.',
        'The only verified content note is its GitHub description: "it\'s for lead".',
      ],
      contextHeading: 'Pending Information',
      contextLead: 'Awaiting source code and README to confirm architecture and purpose.',
      contextParagraphs: [
        'No language, framework, or deployment URL exists yet.',
      ],
      approachHeading: 'Audit Summary',
      approachIntro: 'Facts verified via GitHub REST API.',
      approachPillars: [
        { index: '01', title: 'Visibility', body: 'Public repository under bhamardiwalamadhav9108-wq.' },
        { index: '02', title: 'Description', body: '"it\'s for lead" (no README or commits yet).' },
        { index: '03', title: 'Next Step', body: 'Update card once code and documentation are pushed.' },
      ],
      additionalHeading: 'Audit Note',
      additionalQuote: '“Accurate representation means describing only what is verified today.”',
      additionalNotes: [
        'Canonical URL: https://github.com/bhamardiwalamadhav9108-wq/upgraded-meme',
      ],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Empty Repository',
    },
    isVisible: false,
  },
  {
    id: 'nsfeh',
    index: '12',
    name: 'nsfeh',
    tagline: 'Initialized Public Repository (Awaiting Source Code)',
    description:
      'An initialized empty public GitHub repository under ekaivasutram with no commits, files, README, or description pushed yet. Included transparently so every public repository across all five sources is represented.',
    shortDescription:
      'Empty initialized public repository under ekaivasutram awaiting code and documentation.',
    problemOrOpportunity:
      'Placeholder repository created on 2026-10-28; specific project scope cannot be verified until source code or documentation is pushed.',
    contribution:
      'Repository initialized on GitHub under ekaivasutram (0 KB, no commits as of 2026-12-26).',
    category: 'Experimental Projects',
    status: 'Placeholder',
    entryKind: 'github-repo',
    sourceOwner: 'ekaivasutram',
    repoFullName: 'ekaivasutram/nsfeh',
    repositoryUrl: 'https://github.com/ekaivasutram/nsfeh',
    previewAvailable: false,
    previewNote: 'Repository is currently empty — no code or deployment available.',
    pushedAt: '2026-10-28T16:09:09Z',
    thumbnail: '',
    image: '',
    imageAlt: 'Empty repository placeholder card for nsfeh',
    accentColor: '#9198AD',
    featured: false,
    isFeatured: false,
    tags: ['Empty Repo', 'Placeholder'],
    technologies: ['GitHub'],
    caseStudy: {
      challenge: 'No source files or documentation exist in this repository yet.',
      solution:
        'Listed neutrally using verified GitHub API metadata without speculating on future contents.',
      keyHighlights: [
        'Verified public visibility under ekaivasutram (size: 0 KB, no commits)',
        'Created and last pushed: 2026-10-28',
        'Awaiting README and initial commits',
      ],
    },
    showcase: {
      projectNumber: '12',
      subtitle: 'Empty Public Repository Under ekaivasutram',
      shortDescription:
        'No commits, source files, or description exist yet on ekaivasutram/nsfeh.',
      overviewHeading: 'Verified Metadata Only',
      overviewParagraphs: [
        'During the 2026-12-26 GitHub audit, ekaivasutram/nsfeh returned size 0 KB and HTTP 409 (Git Repository is empty) when requesting its file tree.',
      ],
      contextHeading: 'Pending Information',
      contextLead: 'Details will be expanded once code and documentation are pushed.',
      contextParagraphs: [
        'No language, framework, or deployment URL exists yet.',
      ],
      approachHeading: 'Audit Summary',
      approachIntro: 'Facts verified via GitHub REST API.',
      approachPillars: [
        { index: '01', title: 'Visibility', body: 'Public repository under ekaivasutram.' },
        { index: '02', title: 'Contents', body: '0 KB — no commits or README found.' },
        { index: '03', title: 'Next Step', body: 'Add project files and documentation when ready.' },
      ],
      additionalHeading: 'Audit Note',
      additionalQuote: '“Zero assumptions — every card reflects verified public state.”',
      additionalNotes: ['Canonical URL: https://github.com/ekaivasutram/nsfeh'],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Empty Repository',
    },
    isVisible: false,
  },

  // =========================================================================
  // ADDITIONAL VERIFIED WEB PROPERTIES & INTERNAL INITIATIVES (6 items)
  // Retained from existing portfolio; cleanly typed & filterable separately.
  // =========================================================================
  {
    id: 'mbwriterzzz',
    index: '13',
    name: 'MBWriterzzz',
    tagline: 'WordPress publication for film and pop-culture writing',
    description:
      'A WordPress publication project for film reviews, box-office notes, and pop-culture writing, with categories, search, archives, and structured article layouts.',
    shortDescription:
      'WordPress publication for film and pop-culture articles.',
    problemOrOpportunity:
      'Long-form articles need clear structure and navigation so readers can find related coverage and older posts.',
    contribution:
      'The site is described as a hosted WordPress publication with editorial categories, article structure, and reader navigation.',
    category: 'Web Development',
    status: 'Live',
    entryKind: 'live-property',
    previewUrl: 'https://blogs.mbwriterzzz.com/',
    previewAvailable: true,
    previewNote: 'Standalone editorial blog archive recovered from WordPress and prepared for blogs.mbwriterzzz.com (separate from the main portfolio at mbwriterzzz.com).',
    thumbnail: '/images/projects/mbwriterzzz.svg',
    image: '/images/projects/mbwriterzzz.svg',
    imageAlt: 'MBWriterzzz live WordPress editorial publication schematic',
    accentColor: '#F43F5E',
    featured: false,
    isFeatured: false,
    tags: ['Digital Publishing', 'WordPress', 'Editorial SEO', 'Live Site'],
    technologies: ['WordPress', 'Hostinger', 'SEO', 'HTML5', 'CSS3'],
    liveDeployment: {
      provider: 'Hostinger',
      url: 'https://blogs.mbwriterzzz.com/',
      label: 'Live Preview',
      isVerified: false,
    },
    caseStudy: {
      challenge:
        'Maintaining readable long-form formatting, discoverability, and consistent publishing workflows on an independent blog.',
      solution:
        'The site is described as a WordPress publication with a Top Stories ticker, search, archives, dark-mode reading, and TOC/FAQ article layouts.',
      keyHighlights: [
        'Standalone editorial blog archive targeting blogs.mbwriterzzz.com (migrated from WordPress)',
        'Article structure includes headings, tables of contents, and FAQ blocks',
      ],
    },
    showcase: {
      projectNumber: '13',
      subtitle: 'Film and pop-culture writing on WordPress',
      shortDescription:
        'Standalone editorial publication targeting blogs.mbwriterzzz.com (migrated from WordPress).',
      overviewHeading: 'Publication and article structure',
      overviewParagraphs: [
        'MBWriterzzz is a live WordPress publication focused on cinema commentary, film reviews, and pop-culture theories.',
        'It operates as a hosted web property rather than a public GitHub code repository.',
      ],
      contextHeading: 'Publishing context',
      contextLead:
        'The site and editorial-tool experiments share an interest in readable, structured publishing.',
      contextParagraphs: [
        'No traffic, readership, or publishing-performance figures are included in this portfolio.',
      ],
      approachHeading: 'Site Features',
      approachIntro: 'Configured for reader clarity across desktop and mobile.',
      approachPillars: [
        { index: '01', title: 'Scannable Articles', body: 'Structured headings, Tables of Contents, and FAQ blocks.' },
        { index: '02', title: 'Reader Discovery', body: 'Top Stories ticker, categories, archives, search, and dark-mode toggle.' },
        { index: '03', title: 'Ongoing Iteration', body: 'Refining cover imagery and secondary static pages over time.' },
      ],
      additionalHeading: 'Platform Note',
      additionalQuote: 'The project is a hosted publication rather than a public code repository.',
      additionalNotes: ['Hosted on WordPress/Hostinger; no public GitHub repository.'],
      externalLink: { url: 'https://blogs.mbwriterzzz.com/', label: 'Open Blog' },
    },
    isVisible: true,
  },
  {
    id: 'clothzie',
    index: '14',
    name: 'Clothzie',
    tagline: 'Pre-launch streetwear brand and WooCommerce storefront',
    description:
      'A pre-launch streetwear storefront at clothziestore.com. The project is described as a WordPress and WooCommerce setup with INR pricing and a product catalog in staging.',
    shortDescription:
      'Pre-launch streetwear storefront with a staged catalog and INR setup.',
    problemOrOpportunity:
      'A store needs product, sizing, shipping, and contact information in place before it can support a clear purchase flow.',
    contribution:
      'The project materials describe domain setup and a WordPress/WooCommerce storefront configured for INR pricing.',
    category: 'E-commerce',
    status: 'In Development',
    entryKind: 'live-property',
    previewUrl: 'https://clothziestore.com/',
    previewAvailable: true,
    previewNote: 'The linked site is described as a pre-launch storefront with its catalog in staging.',
    thumbnail: '/images/projects/clothzie-brand.svg',
    image: '/images/projects/clothzie-brand.svg',
    imageAlt: 'Clothzie streetwear brand and digital commerce pre-launch graphic',
    accentColor: '#A77BFF',
    featured: false,
    isFeatured: false,
    tags: ['Clothing Brand', 'WooCommerce', 'Digital Commerce', 'Pre-Launch'],
    technologies: ['WordPress', 'WooCommerce', 'Hostinger'],
    liveDeployment: {
      provider: 'Hostinger',
      url: 'https://clothziestore.com/',
      label: 'Live Preview',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Preparing a credible INR-ready streetwear storefront before populating full SKU photography and policies.',
      solution:
        'Project notes describe a WordPress and WooCommerce setup at clothziestore.com with an INR cart.',
      keyHighlights: [
        'Pre-launch status; catalog and customer-facing pages remain in preparation',
      ],
    },
    showcase: {
      projectNumber: '14',
      subtitle: 'Streetwear Brand Building & WooCommerce Exploration',
      shortDescription:
        'Live pre-launch WooCommerce storefront at clothziestore.com (non-GitHub venture).',
      overviewHeading: 'Pre-launch storefront',
      overviewParagraphs: [
        'Clothzie is a streetwear brand project with a WordPress and WooCommerce storefront.',
        'The project is labelled pre-launch, with its product catalog described as still in staging.',
      ],
      contextHeading: 'Current stage',
      contextLead: 'The storefront is pre-launch; this entry does not describe an operating retail business.',
      contextParagraphs: [
        'Remaining launch steps include finalizing apparel SKUs, sizing tables, imagery, and static brand pages.',
      ],
      approachHeading: 'Commercial Focus',
      approachIntro: 'Focusing on core e-commerce fundamentals first.',
      approachPillars: [
        { index: '01', title: 'Brand Positioning', body: 'Contemporary streetwear storytelling and visual direction.' },
        { index: '02', title: 'Owned Storefront', body: 'WordPress + WooCommerce on Hostinger configured for INR.' },
        { index: '03', title: 'Launch Readiness', body: 'Catalog curation and subpage completion before traffic campaigns.' },
      ],
      additionalHeading: 'Note',
      additionalQuote: 'The site is a preview of work in progress.',
      additionalNotes: ['Hosted web property — no public GitHub repository.'],
      externalLink: { url: 'https://clothziestore.com/', label: 'Live Preview' },
    },
    isVisible: true,
  },
  {
    id: 'multi-agent-ai-content-infrastructure',
    index: '15',
    name: 'Multi-Agent AI Content Infrastructure',
    tagline: 'Modular Multi-Agent Pipeline for Structured Editorial Publishing',
    description:
      'An internal Node.js CLI exploration splitting editorial creation into specialized sequential stages — keyword research, strategy, drafting, humanization, SEO scoring, mistake checking, and WordPress/Blogger export — with multi-provider LLM fallbacks.',
    shortDescription:
      'Internal Node.js CLI multi-agent editorial pipeline (research, SEO, QA, CMS prep).',
    problemOrOpportunity:
      'Single-prompt article generation produces generic phrasing, weak SEO structure, and brittle formatting. Role-separated stages create inspectable quality gates.',
    contribution:
      'Designed the Node.js CLI orchestrator, sequential agent prompts, multi-provider waterfall (Gemini -> Groq -> OpenRouter -> Ollama), and CMS export formatting.',
    category: 'Artificial Intelligence',
    status: 'In Development',
    entryKind: 'internal-build',
    previewAvailable: false,
    previewNote: 'Internal Node.js CLI build — no public GitHub repository or web UI.',
    thumbnail: '/images/projects/multi-agent-content.svg',
    image: '/images/projects/multi-agent-content.svg',
    imageAlt:
      'Architecture diagram of Multi-Agent AI Content Infrastructure showing six stages and multi-provider LLM waterfall',
    accentColor: '#38BDF8',
    featured: false,
    isFeatured: false,
    tags: ['Multi-Agent', 'Editorial Automation', 'SEO', 'Internal CLI'],
    technologies: ['Node.js', 'JavaScript', 'Gemini', 'Multi-Agent', 'WordPress', 'SEO'],
    caseStudy: {
      challenge:
        'Combining current web context, readable tone, heading discipline, and clean HTML output inside repeatable editorial runs.',
      solution:
        'Separated generation into sequential CLI modules (Research, Strategy, Writer, Humanizer, SEO, Mistake Checker, Fixer, HTML Converter) with fallback model routing.',
      keyHighlights: [
        'Operated locally via CLI with human topic selection and editorial review',
        'No public GitHub repo or hosted SaaS interface yet',
      ],
    },
    showcase: {
      projectNumber: '15',
      subtitle: 'Specialized Editorial Agents Instead of One Prompt',
      shortDescription:
        'Internal CLI multi-agent pipeline connecting research, SEO, QA, and CMS export prep.',
      overviewHeading: 'Modular Pipeline Architecture',
      overviewParagraphs: [
        'Built to address formatting and tone issues discovered while publishing articles on real sites.',
        'Operates locally via terminal scripts with multi-provider model fallback across Gemini, Groq, OpenRouter, and Ollama.',
      ],
      contextHeading: 'Implemented vs. Future Scope',
      contextLead: 'CLI modules run locally; no hosted multi-tenant dashboard exists.',
      contextParagraphs: [
        'Factual verification and final editorial judgment remain human-in-the-loop steps.',
      ],
      approachHeading: 'Pipeline Stages',
      approachIntro: 'Sequential artifacts passed between single-purpose stages.',
      approachPillars: [
        { index: '01', title: 'Research & Strategy', body: 'Autocomplete queries, snippets, and editorial outline profile.' },
        { index: '02', title: 'Critique & SEO QA', body: 'Checks phrasing clichés, heading hierarchy, and SEO scoring.' },
        { index: '03', title: 'Model Waterfall & Export', body: 'Fallback provider routing with WordPress/Blogger/Telegram export.' },
      ],
      additionalHeading: 'Note',
      additionalQuote: '“Splitting generation from auditing makes AI output inspectable.”',
      additionalNotes: ['Internal project; not published as a public GitHub repository.'],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Internal CLI Workflow',
    },
    isVisible: false,
  },
  {
    id: 'venture-agent-matrix',
    index: '16',
    name: 'Venture Agent Matrix',
    tagline: 'Multi-Agent Opportunity & Lead Discovery Prototype',
    description:
      'An internal Python/Gemini CLI discovery prototype splitting opportunity research into capability analysis, query planning, calibrated 0–100 scoring, URL deduplication, and SQLite-cached Markdown/CSV reports.',
    shortDescription:
      'Internal Python/Gemini CLI prototype for structured opportunity discovery and scoring.',
    problemOrOpportunity:
      'Unconstrained LLM brainstorming exaggerates relevance and invents weak market fit signals when scanning public listings.',
    contribution:
      'Implemented modular scoring, source-attribution guardrails, and SQLite caching in an internal Python CLI workflow.',
    category: 'Artificial Intelligence',
    status: 'Prototype',
    entryKind: 'internal-build',
    previewAvailable: false,
    previewNote: 'Internal Python CLI prototype — no public repository or web deployment.',
    thumbnail: '/images/projects/market-agent.svg',
    image: '/images/projects/market-agent.svg',
    imageAlt: 'Venture Agent Matrix conceptual multi-node signal diagram',
    accentColor: '#A77BFF',
    featured: false,
    isFeatured: false,
    tags: ['Opportunity Discovery', 'Scoring Rubrics', 'Multi-Agent'],
    technologies: ['Python', 'Gemini', 'Multi-Agent', 'SQLite'],
    showcase: {
      projectNumber: '16',
      subtitle: 'Structured Opportunity Discovery & Signal Calibration',
      shortDescription:
        'Internal CLI research prototype outputting source-attributed Markdown/CSV briefs.',
      overviewHeading: 'Grounded Market Research',
      overviewParagraphs: [
        'Separates search planning, deterministic scoring calibration, deduplication, and SQLite-cached reporting so every claim links back to an inspectable source.',
      ],
      contextHeading: 'Honest Scope',
      contextLead: 'Internal CLI exploration — no public web app or repository.',
      contextParagraphs: [
        'Used for structured problem discovery and capability-to-need experimentation.',
      ],
      approachHeading: 'Pipeline Design',
      approachIntro: 'Deterministic validation wraps LLM summarization.',
      approachPillars: [
        { index: '01', title: 'Capability Matching', body: '0–100 calibrated rubric against public problem signals.' },
        { index: '02', title: 'Source Guardrails', body: 'Preserves direct links and flags unverified claims.' },
        { index: '03', title: 'SQLite Caching', body: 'Avoids redundant parsing and API requests.' },
      ],
      additionalHeading: 'Note',
      additionalQuote: '“Useful market intelligence comes from evidence, not optimistic summaries.”',
      additionalNotes: ['Internal prototype; no public GitHub repository.'],
      externalLink: null,
      statusNote: 'Preview Coming Soon — Internal CLI Prototype',
    },
    isVisible: false,
  },
  {
    id: 'circular-commerce-model',
    index: '17',
    name: 'Circular Commerce Model',
    tagline: 'Sustainable Unit Economics & Made-to-Order Concept',
    description:
      'A conceptual business-modeling framework exploring how made-to-order pacing, durable packaging, and repairability interact with inventory risk and unit margins in small consumer brands.',
    shortDescription:
      'Conceptual business framework linking circular craft operations with unit economics.',
    problemOrOpportunity:
      'Small brands often tie up cash in speculative stock while overlooking how made-to-order pacing and BOM tracking curb deadstock waste.',
    contribution:
      'Mapped cost components and small-batch scenarios informed by handmade commerce planning.',
    category: 'Experimental Projects',
    status: 'Concept',
    entryKind: 'concept',
    previewAvailable: false,
    previewNote: 'Conceptual framework note — not a software product.',
    thumbnail: '/images/projects/circular-model.svg',
    image: '/images/projects/circular-model.svg',
    imageAlt: 'Circular Commerce Model closed-loop diagram',
    accentColor: '#34D399',
    featured: false,
    isFeatured: false,
    tags: ['Circular Economy', 'Unit Economics', 'Concept'],
    technologies: ['Business Modeling', 'Unit Economics'],
    showcase: {
      projectNumber: '17',
      subtitle: 'Unit Economics Through a Made-to-Order Lens',
      shortDescription:
        'Early-stage business concept exploring deadstock reduction and BOM clarity.',
      overviewHeading: 'Concept Overview',
      overviewParagraphs: [
        'A working thought framework weighing material waste, lead times, packaging reuse, and repair loops against small-brand cash flow.',
      ],
      contextHeading: 'Boundaries',
      contextLead: 'Conceptual exploration only — no audited multi-brand study or software tool.',
      contextParagraphs: [
        'Directly informed the practical BOM tracking approach built into Knotique Business Manager.',
      ],
      approachHeading: 'Conceptual Dimensions',
      approachIntro: 'Three lenses for evaluating consumer product ventures.',
      approachPillars: [
        { index: '01', title: 'Zero-Deadstock Pacing', body: 'Made-to-order batches vs. speculative inventory lockup.' },
        { index: '02', title: 'Care & Longevity', body: 'Clear care guidance extending everyday product lifespan.' },
        { index: '03', title: 'BOM Visibility', body: 'Per-unit material and packaging costing before setting margins.' },
      ],
      additionalHeading: 'Note',
      additionalQuote: '“Sustainability holds up when it also makes small-batch operations calmer.”',
      additionalNotes: ['Conceptual framework — no code repository or deployment.'],
      externalLink: null,
      statusNote: 'Conceptual Framework — Strategy Note',
    },
    isVisible: false,
  },
  {
    id: 'bio-algorithmic-optimizer',
    index: '18',
    name: 'Bio-Algorithmic Optimizer',
    tagline: 'Nature-Inspired Routing & Systems Exploration',
    description:
      'An interdisciplinary conceptual study examining how decentralized biological transport patterns — such as Physarum polycephalum nutrient networks — inspire resilient routing heuristics in digital systems.',
    shortDescription:
      'Conceptual study bridging biological adaptive networks and routing logic.',
    problemOrOpportunity:
      'Rigid centralized routing structures can become brittle when individual nodes drop or local demand shifts.',
    contribution:
      'Synthesized interdisciplinary notes comparing biological path reinforcement with adaptive graph-routing heuristics.',
    category: 'Experimental Projects',
    status: 'Concept',
    entryKind: 'concept',
    previewAvailable: false,
    previewNote: 'Conceptual interdisciplinary study — no software deployment.',
    thumbnail: '/images/projects/bio-algo.svg',
    image: '/images/projects/bio-algo.svg',
    imageAlt: 'Bio-Algorithmic Optimizer branching network vector diagram',
    accentColor: '#347DFF',
    featured: false,
    isFeatured: false,
    tags: ['Systems Thinking', 'Bio-Inspired', 'Interdisciplinary'],
    technologies: ['Systems Modeling', 'Graph Heuristics'],
    showcase: {
      projectNumber: '18',
      subtitle: 'Lessons From Biological Transport Networks',
      shortDescription:
        'Conceptual study connecting biological path formation to decentralized routing ideas.',
      overviewHeading: 'Curiosity Across Biology & Computation',
      overviewParagraphs: [
        'Explores how decentralized biological organisms allocate resources without central controllers — and where software still requires deterministic guarantees.',
      ],
      contextHeading: 'Boundaries',
      contextLead: 'Purely conceptual — no production logistics tool or deployment claimed.',
      contextParagraphs: [
        'Kept honest as a science-inspired mental model alongside hands-on software work.',
      ],
      approachHeading: 'Lines of Inquiry',
      approachIntro: 'Comparing local feedback rules against static trees.',
      approachPillars: [
        { index: '01', title: 'Path Reinforcement', body: 'Positive flow feedback strengthening high-utility edges.' },
        { index: '02', title: 'Graceful Pruning', body: 'Decay parameters removing idle network branches.' },
        { index: '03', title: 'Failure Boundaries', body: 'Where deterministic rules and auditability remain mandatory.' },
      ],
      additionalHeading: 'Note',
      additionalQuote: '“Cross-disciplinary reading widens the ideas you bring to software architecture.”',
      additionalNotes: ['Conceptual note — no code repository or live preview.'],
      externalLink: null,
      statusNote: 'Conceptual Study — No Live Deployment',
    },
    isVisible: false,
  },
];
