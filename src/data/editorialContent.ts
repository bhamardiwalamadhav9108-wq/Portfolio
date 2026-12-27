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
  repositoryUrl?: string;
  repoFullName?: string;
  liveUrl?: string;
  liveLabel?: string;
  previewAvailable: boolean;
  previewNote?: string;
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
  currentStage: 'Live Project' | 'Pre-launch' | 'Prototype' | 'Concept';
  opportunity: string;
  problem: string;
  hypothesis: string;
  direction: string;
  whatExists: string[];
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
    repositoryUrl: project.repositoryUrl,
    repoFullName: project.repoFullName,
    liveUrl: project.previewAvailable ? project.previewUrl : undefined,
    liveLabel: project.liveDeployment?.label,
    previewAvailable: project.previewAvailable,
    previewNote: project.previewNote,
    statusNote: project.showcase.statusNote,
    modalProject: project,
  }));

export const githubRepoProjects: ShowcaseProject[] = projectsData.filter(
  (project) => project.entryKind === 'github-repo' && project.isVisible
);

export const allProjects: ShowcaseProject[] = projectsData.filter(
  (project) => project.isVisible
);

export const researchJournalEntries: ResearchJournalEntry[] = [
  {
    id: 'res-multi-agent-editorial',
    index: '01',
    domain: 'AI & Editorial Workflows',
    timeframe: 'In development',
    statusLabel: 'Active Inquiry',
    question:
      'Where does a multi-stage AI workflow make generated content easier to review?',
    context:
      'A local Node.js pipeline is organized into research, planning, drafting, editorial checks, scoring, and CMS preparation. The staged design makes intermediate work visible.',
    approach:
      'The prototype separates these tasks into command-line stages and can route between model providers. Human review remains part of the workflow.',
    observations:
      'The stages expose checks and intermediate output. The project does not yet document a controlled comparison against a single-prompt workflow.',
    limitations:
      'No controlled evaluation is published. Source quality, factual accuracy, and final editorial judgment still require human review.',
    furtherExploration:
      'Compare a small set of outputs with and without each stage, then record the corrections that review actually catches.',
    tags: ['AI Workflows', 'Editorial Review', 'Node.js'],
  },
  {
    id: 'res-ai-discovery',
    index: '02',
    domain: 'AI & Opportunity Discovery',
    timeframe: 'Prototype',
    statusLabel: 'Ongoing Exploration',
    question:
      'How can public-source research be organized without overstating what it says about demand?',
    context:
      'The Venture Agent Matrix prototype organizes public listings, normalizes and deduplicates URLs, and applies an explicit scoring rubric to produce research notes.',
    approach:
      'A Python command-line workflow uses structured scoring, source links, and cached reports around language-model summaries.',
    observations:
      'These checks make the brief easier to inspect. A score or summary cannot establish that a problem is common or that anyone will pay to solve it.',
    limitations:
      'Public sources miss private workflows and may be incomplete. Direct conversations and other primary evidence are still needed to validate an opportunity.',
    furtherExploration:
      'Test the rubric against a few concrete examples and state the assumptions behind each score.',
    tags: ['Opportunity Discovery', 'Scoring Rubrics', 'Validation'],
  },
  {
    id: 'res-commerce-operations',
    index: '03',
    domain: 'Commerce & Operations',
    timeframe: 'Project context',
    statusLabel: 'Active Inquiry',
    question:
      'Can one lightweight workflow connect materials, production, orders, and product costs for a small craft business?',
    context:
      'The Knotique Business Manager repository describes product recipes, production records, order imports, and worker payouts. CLOTHZIE is a separate pre-launch storefront project.',
    approach:
      'The project material links bill-of-materials costing with production and marketplace order data; a separate concept considers made-to-order pacing.',
    observations:
      'The portfolio documents software and storefront setup, not measured cost savings, customer use, or inventory outcomes.',
    limitations:
      'No published operator feedback or audited unit-cost data is available here. The work should not be described as validated for other business types.',
    furtherExploration:
      'Record a real workflow and its costs before making claims about efficiency or margins.',
    tags: ['Unit Economics', 'BOM Costing', 'Digital Commerce'],
  },
  {
    id: 'res-space-health',
    index: '04',
    domain: '3D Interfaces & Telemetry',
    timeframe: 'Prototype',
    statusLabel: 'Ongoing Exploration',
    question:
      'How should an interface distinguish simulated readings from live sensor data while showing anatomical context?',
    context:
      'VITALIS is a software prototype combining a BodyParts3D anatomy viewer with telemetry panels and data-provenance labels.',
    approach:
      'The repository describes a Three.js anatomy view, modular interface sections, telemetry examples, and a compatibility gate for the dense workstation layout.',
    observations:
      'The interface labels data provenance in the prototype. No usability or clinical outcome study is documented.',
    limitations:
      'This is not clinically validated, hardware certified, or tested in an aerospace setting. Simulated readings are not medical measurements.',
    furtherExploration:
      'Keep simulated and live data paths explicit, and test interface comprehension before expanding the scope.',
    tags: ['VITALIS', 'Three.js', 'Telemetry Design'],
  },
  {
    id: 'res-procedural-systems',
    index: '05',
    domain: 'Browser Graphics & Systems Ideas',
    timeframe: 'Concept',
    statusLabel: 'Conceptual Frame',
    question:
      'When are procedural browser graphics or biology-inspired network ideas useful in software?',
    context:
      'SWAFlibs is a small Canvas sketch; the Bio-Algorithmic Optimizer is a conceptual note about adaptive routing. They are separate explorations.',
    approach:
      'One exploration draws curves in Canvas 2D. The other compares local feedback and path reinforcement as a systems metaphor.',
    observations:
      'The Canvas sketch demonstrates browser-native drawing. The routing note is conceptual and does not implement or evaluate an algorithm.',
    limitations:
      'Neither exploration demonstrates production performance or a practical routing improvement. A biological analogy is not evidence that a software design will work.',
    furtherExploration:
      'Choose one small, testable use case before turning either exploration into a reusable tool.',
    tags: ['Canvas 2D', 'Geometry', 'Systems Thinking'],
  },
];

export const ideaStudioConcepts: IdeaStudioConcept[] = [
  {
    id: 'idea-knotique-ops',
    index: '01',
    title: 'Knotique Business Manager',
    domain: 'Business Software / Operations',
    currentStage: 'Live Project',
    opportunity:
      'A small craft operation may need to keep product recipes, materials, production, orders, and payouts in view together.',
    problem:
      'The linked project repository documents separate records for inventory, production, marketplace orders, and costing.',
    hypothesis:
      'A focused operations portal can bring those records into one workflow without the scope of a general enterprise system.',
    direction:
      'The project has a public source repository and a listed frontend preview. Real operator use and business outcomes are not documented here.',
    whatExists: [
      'The repository describes React and Vite on the frontend with Express, Knex, and SQLite on the backend.',
      'Documented modules include product costing, order CSV imports, production records, materials, and worker payouts.',
    ],
    nextStep:
      'Document operator feedback and verify backend availability before adding claims about day-to-day use.',
  },
  {
    id: 'idea-clothzie-commerce',
    index: '02',
    title: 'CLOTHZIE',
    domain: 'Apparel Brand / Digital Commerce',
    currentStage: 'Pre-launch',
    opportunity:
      'A direct storefront gives the brand a place to present its products, sizing, policies, and point of view.',
    problem:
      'The project records a WordPress and WooCommerce setup with a catalog still in staging.',
    hypothesis:
      'A focused product range and complete buying information can make the store easier to understand before launch.',
    direction:
      'Keep the site labelled pre-launch until the catalog and customer-facing information are ready.',
    whatExists: [
      'The project lists a WordPress and WooCommerce storefront at clothziestore.com.',
      'The site is described as pre-launch, with an INR setup and product catalog in staging.',
    ],
    nextStep:
      'Complete the first product range, sizing, shipping and returns information, and contact details before announcing a launch.',
  },
  {
    id: 'idea-yourvideo-platform',
    index: '03',
    title: 'YourVideo Real-Time A/V Control Plane',
    domain: 'Developer Infrastructure / WebRTC',
    currentStage: 'Prototype',
    opportunity:
      'Developers building audio and video rooms may need account, room, and access controls alongside a separate media service.',
    problem:
      'The repository is organized around separating application controls from LiveKit Cloud media transport.',
    hypothesis:
      'A separate control plane, typed SDK, and developer console can make room integration easier to manage.',
    direction:
      'The public repository documents a local prototype and tests with mocked providers; live cloud checks need credentials.',
    whatExists: [
      'Repository documentation lists a FastAPI control plane, TypeScript client SDK, React console, playground, and optional AI runtime.',
      'The status note records local checks and says real LiveKit Cloud integration tests were skipped without credentials.',
    ],
    nextStep:
      'Run the live integration checks with configured credentials before presenting a hosted demo.',
  },
  {
    id: 'idea-circular-commerce',
    index: '04',
    title: 'Circular Commerce Model',
    domain: 'Business Model / Concept',
    currentStage: 'Concept',
    opportunity:
      'Small product businesses can consider inventory exposure, product lifespan, material use, and unit economics together.',
    problem:
      'The idea is currently a planning note; it has no tested business model or software implementation.',
    hypothesis:
      'Made-to-order pacing, repair options, and clear per-unit material costs may support a more deliberate small-batch model.',
    direction:
      'Treat the idea as a framework for questions, not as an operating venture or a proven sustainability model.',
    whatExists: [
      'A concept note links made-to-order production, material use, packaging, repair, and per-unit margins.',
      'No operating data, customer research, or measured environmental outcomes are published here.',
    ],
    nextStep:
      'Model one product example with explicit assumptions, then compare it with actual costs and lead times.',
  },
];
