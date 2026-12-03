import {
  projectsData,
  type Project,
  type ProjectCategory,
  type ProjectDevelopmentStatus,
  type ShowcaseDetailContent,
} from './projects';

export type { ProjectCategory, ProjectDevelopmentStatus, ShowcaseDetailContent };
export type ShowcaseProject = Project;

export interface FeaturedWorkEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectDevelopmentStatus;
  overview: string;
  problemOrOpportunity: string;
  contribution: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  identityCaption?: string;
  accent: string;
  layoutVariant: 'spread-1' | 'spread-2' | 'spread-3';
  liveUrl?: string;
  liveLabel?: string;
  statusNote?: string;
  modalProject: ShowcaseProject;
}

export interface ResearchJournalEntry {
  id: string;
  index: string;
  domain: string;
  timeframe: string;
  statusLabel: 'Active Inquiry' | 'Ongoing Exploration' | 'Conceptual Frame';
  question: string;
  context: string;
  approach: string;
  observations: string;
  limitations: string;
  furtherExploration: string;
  tags: string[];
}

export interface IdeaStudioConcept {
  id: string;
  index: string;
  title: string;
  domain: string;
  currentStage: 'Active Prototype' | 'Concept Shaping' | 'Early Exploration';
  opportunity: string;
  problem: string;
  hypothesis: string;
  direction: string;
  actualExperiments: string[];
  nextStep: string;
}

export const featuredWorkEntries: FeaturedWorkEntry[] = projectsData
  .filter((project) => project.isFeatured && project.isVisible)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
  .map((project, idx) => ({
    id: project.id,
    index: project.index,
    title: project.name,
    subtitle: project.tagline,
    category: project.category,
    status: project.status,
    overview: project.description,
    problemOrOpportunity: project.problemOrOpportunity,
    contribution: project.contribution,
    technologies: project.technologies,
    image: project.image,
    imageAlt: project.imageAlt,
    secondaryImage: project.secondaryImage,
    secondaryLabel: project.secondaryLabel,
    identityCaption: project.identityCaption,
    accent: project.accentColor,
    layoutVariant:
      project.layoutVariant ??
      (idx === 0 ? 'spread-1' : idx === 1 ? 'spread-2' : 'spread-3'),
    liveUrl: project.liveDeployment?.url,
    liveLabel: project.liveDeployment?.label,
    statusNote: project.showcase.statusNote,
    modalProject: project,
  }));

export const directoryProjects: ShowcaseProject[] = projectsData.filter(
  (project) => !project.isFeatured && project.isVisible
);

export const allProjects: ShowcaseProject[] = projectsData.filter(
  (project) => project.isVisible
);

export const researchJournalEntries: ResearchJournalEntry[] = [
  {
    id: 'res-multi-agent-editorial',
    index: '01',
    domain: 'Multi-Agent AI & Content Systems',
    timeframe: '2025 — Present',
    statusLabel: 'Active Inquiry',
    question:
      'How do role-separated AI agents improve structural reliability, SEO accuracy, and human tone compared to single-prompt generation?',
    context:
      'Operating MBWriterzzz alongside developing Node.js blogging pipelines made clear where single-shot LLM articles fail: stiff phrasing, skipped headings, ungrounded links, and brittle JSON formatting.',
    approach:
      'Decomposing generation into sequential CLI agents—separating keyword autocomplete research, editorial strategy, drafting, cliché checks, SEO scoring, and final HTML conversion—backed by a multi-provider model waterfall.',
    observations:
      'Splitting evaluation (mistake checking and 5-dimension scoring) from drafting consistently catches formatting defects and repetitive phrasing before export.',
    limitations:
      'Fact verification and final editorial judgment still depend on human review, and external search snippets can vary in quality depending on the topic.',
    furtherExploration:
      'Tightening reference verification and testing lighter orchestration layers for selective agent re-runs.',
    tags: ['Multi-Agent Pipelines', 'Editorial QA', 'Node.js CLI'],
  },
  {
    id: 'res-ai-discovery',
    index: '02',
    domain: 'AI & Opportunity Discovery',
    timeframe: '2024 — Present',
    statusLabel: 'Ongoing Exploration',
    question:
      'How can structured LLM pipelines surface verifiable market problems without fabricating relevance or user demand?',
    context:
      'Early product discovery easily drifts into confirmation bias. When language models summarize scattered threads or listings without guardrails, they often smooth over weak evidence.',
    approach:
      'Building Python CLI discovery prototypes (Venture Agent Matrix) with explicit 0–100 scoring rubrics, URL canonicalization, deduplication, and strict anti-fabrication checks.',
    observations:
      'Deterministic post-processing and rubric constraints produce far more honest opportunity briefs than open-ended brainstorming prompts.',
    limitations:
      'Public web sources reflect what people post openly and miss private operational workflows; direct conversations remain essential before building.',
    furtherExploration:
      'Refining scoring calibration across niche service and software verticals.',
    tags: ['Opportunity Discovery', 'Scoring Rubrics', 'Validation'],
  },
  {
    id: 'res-commerce-operations',
    index: '03',
    domain: 'Digital Commerce & Craft Unit Economics',
    timeframe: '2025 — Present',
    statusLabel: 'Active Inquiry',
    question:
      'What operational tooling keeps small-batch, handmade, and emerging D2C apparel brands lean without excess inventory?',
    context:
      'Building Knotique Business Manager alongside launching the Clothzie storefront highlighted the gap between front-end e-commerce templates and real backend operations—material costing, artisan payouts, and multi-marketplace CSV chaos.',
    approach:
      'Connecting Bill-of-Materials (BOM) recipes directly to daily production logs and marketplace order ingestion while exploring made-to-order pacing in Circular Commerce Model.',
    observations:
      'Visibility into raw material usage per unit and transparent lead-time communication prevent silent margin erosion far earlier than ad optimization.',
    limitations:
      'Current operational testing centers on handmade crochet workflows and early storefront staging rather than high-volume warehouse fulfillment.',
    furtherExploration:
      'Applying structured SKU costing and care-longevity practices across both craft goods and apparel.',
    tags: ['Unit Economics', 'BOM Costing', 'Digital Commerce'],
  },
  {
    id: 'res-space-health',
    index: '04',
    domain: 'Biomedical Visualization & Telemetry UI',
    timeframe: '2025 — Present',
    statusLabel: 'Ongoing Exploration',
    question:
      'How should complex physiological telemetry and 3D anatomical context be structured so operators recognize anomalies without alarm fatigue?',
    context:
      'Through the VITALIS prototype, studying aerospace-inspired health consoles where isolated crews or remote operators need fast situational clarity across multiple vital streams.',
    approach:
      'Pairing BodyParts3D 4.0 WebGL anatomy with 14 modular telemetry panels, explicit [LIVE]/[SIMULATED]/[SAMPLE] provenance badges, and workstation screen gates.',
    observations:
      'Explicit provenance labeling and structure isolation immediately clarify what a user is looking at, reducing ambiguity between simulated baselines and live streams.',
    limitations:
      'Strictly a local software and 3D UI engineering prototype—no clinical validation, hardware certification, or aerospace testing has been performed.',
    furtherExploration:
      'Improving anomaly trend legibility and testing lightweight sensor adapter abstractions.',
    tags: ['VITALIS', 'Three.js', 'Telemetry Design'],
  },
  {
    id: 'res-procedural-systems',
    index: '05',
    domain: 'Procedural Web & Bio-Inspired Heuristics',
    timeframe: '2023 — Present',
    statusLabel: 'Conceptual Frame',
    question:
      'Where do lightweight math-driven canvas kinematics and decentralized biological routing heuristics help software stay lean and adaptable?',
    context:
      'Drawn from ongoing curiosity in physics, biology, and creative frontend work (SWAFlibs and Bio-Algorithmic Optimizer): favoring mathematical rules over heavy static assets or brittle central trees.',
    approach:
      'Writing browser-native Canvas 2D inverse-kinematics chains alongside conceptual graph-routing studies inspired by Physarum polycephalum path reinforcement.',
    observations:
      'Minimal trigonometric constraints feel remarkably organic on screen, while biological path analogies clarify trade-offs between adaptability and deterministic predictability.',
    limitations:
      'Canvas simulations must respect device CPU budgets and reduced-motion preferences, and bio-inspired metaphors require strict bounds in production systems.',
    furtherExploration:
      'Packaging reusable reduced-motion-safe kinematics primitives for interactive web interfaces.',
    tags: ['SWAFlibs', 'Kinematics', 'Systems Thinking'],
  },
];

export const ideaStudioConcepts: IdeaStudioConcept[] = [
  {
    id: 'idea-knotique-ops',
    index: '01',
    title: 'Craft & Workshop Operating System',
    domain: 'Business Software / Operations',
    currentStage: 'Active Prototype',
    opportunity:
      'Small handmade and custom-order workshops outgrow spreadsheets quickly once raw materials, multiple marketplaces, and artisan piece rates overlap.',
    problem:
      'Manual tracking across Flipkart, Amazon, Etsy, and Meesho orders leads to miscounted yarn stock, delayed payouts, and unclear unit margins.',
    hypothesis:
      'Tying Bill-of-Materials recipes directly to daily production logs and multi-platform CSV order ingestion keeps small workshops accurate without enterprise ERP overhead.',
    direction:
      'Continue refining Knotique Business Manager across Admin, Vendor, and Sub-Vendor workflows with clean costing and export tooling.',
    actualExperiments: [
      'Built and deployed Knotique Business Manager live on Netlify with React, Express, and Knex/SQLite.',
      'Implemented CSV platform auto-detection, BOM costing, worker wage calculations, and PDF packing slips.',
    ],
    nextStep:
      'Gather real workflow feedback from workshop operators and expand reporting and inventory alerts.',
  },
  {
    id: 'idea-clothzie-commerce',
    index: '02',
    title: 'Clothzie — Direct Streetwear Storefront',
    domain: 'Apparel Brand / Digital Commerce',
    currentStage: 'Concept Shaping',
    opportunity:
      'Launching an independent streetwear clothing brand provides hands-on learning across brand storytelling, merchandising, pricing, and digital retail.',
    problem:
      'Default e-commerce starter templates feel generic and break trust when product catalogs, sizing clarity, and contact pages are incomplete.',
    hypothesis:
      'A focused streetwear storefront built around distinct brand identity, clear INR pricing, and cohesive product presentation establishes stronger customer confidence than bloated generic catalogs.',
    direction:
      'Transition clothziestore.com from its pre-launch WordPress/WooCommerce staging setup into a curated initial apparel drop.',
    actualExperiments: [
      'Provisioned clothziestore.com on Hostinger with WordPress, WooCommerce, and INR storefront setup.',
      'Defined initial streetwear brand direction and pre-launch storefront layout.',
    ],
    nextStep:
      'Populate initial apparel SKUs, resolve incomplete template pages (/about, /contact), and prepare launch visuals.',
  },
  {
    id: 'idea-editorial-agent-ops',
    index: '03',
    title: 'Inspectable Multi-Agent Editorial Pipeline',
    domain: 'AI Tooling / Content Systems',
    currentStage: 'Active Prototype',
    opportunity:
      'Independent publications and content teams want AI research and formatting speed without sacrificing structure, SEO discipline, or factual clarity.',
    problem:
      'Single-prompt generators mix drafting, citation formatting, and proofreading into one opaque step that consistently produces robotic filler.',
    hypothesis:
      'Breaking writing into small, single-purpose agents with explicit QA audits and multi-provider fallbacks yields cleaner, easier-to-verify drafts.',
    direction:
      'Evolve the Node.js CLI blogging pipelines toward cleaner modular stages, stronger source attribution, and selective re-runs.',
    actualExperiments: [
      'Implemented 12+ sequential CLI agent modules covering research, strategy, drafting, humanization, SEO scoring, and WordPress/Blogger export.',
      'Tested multi-provider LLM routing across Gemini, Groq, OpenRouter, and local Ollama.',
    ],
    nextStep:
      'Harden citation validation and evaluate lightweight web controls on top of the CLI runner.',
  },
  {
    id: 'idea-vitalis-telemetry',
    index: '04',
    title: 'VITALIS Calm Telemetry Interface',
    domain: '3D Visualization / Interface Study',
    currentStage: 'Early Exploration',
    opportunity:
      'Dense monitoring dashboards overwhelm operators with raw numbers instead of pairing spatial anatomy with clear status provenance.',
    problem:
      'Multi-signal health consoles rarely distinguish simulated baselines cleanly or guide attention smoothly between vitals and anatomical regions.',
    hypothesis:
      'Combining 3D anatomical isolation with provenance-tagged vitals and calm visual hierarchy makes complex physiological interfaces easier to scan.',
    direction:
      'Keep iterating on VITALIS as an engineering visualization study while respecting clear non-clinical safety boundaries.',
    actualExperiments: [
      'Integrated BodyParts3D 4.0 WebGL meshes (2,234 selectable parts) with 14 modular telemetry panels in React 19 + Three.js.',
      'Built automated validation scripts for mesh integrity, exploded layout packing, and device viewport gating.',
    ],
    nextStep:
      'Refine live-vs-simulated sensor adapter interfaces and simplify responsive diagnostic summaries.',
  },
];
