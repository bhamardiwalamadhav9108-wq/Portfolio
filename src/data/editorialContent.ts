import type { Project, ProjectCategory, ProjectDevelopmentStatus } from './projects';

/**
 * NOTE ON EXAMPLE URLS:
 * Project repository and live preview URLs below are structured placeholder examples
 * following the repository owner namespace (bhamardiwalamadhav9108-wq) and RFC 2606
 * example domains (*.example.com). Replace them with final published URLs when live.
 */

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
  primaryVisual: string;
  primaryVisualAlt: string;
  secondaryVisual?: string;
  secondaryVisualAlt?: string;
  emblemVisual?: string;
  accent: string;
  layoutVariant: 'vitalis' | 'swaflibs' | 'knotique';
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  repoLabel: string;
  modalProject: Project;
}

export interface SecondaryWorkEntry {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  status: ProjectDevelopmentStatus;
  summary: string;
  contribution: string;
  visual: string;
  liveUrl: string;
  repoUrl: string;
  modalProject: Project;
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

export const featuredWorkEntries: FeaturedWorkEntry[] = [
  {
    id: 'vitalis',
    index: '01',
    title: 'VITALIS',
    subtitle: 'Interplanetary Human Health & Telemetry Concept',
    category: 'Research & Experimentation',
    status: 'Research & Concept',
    overview:
      'A conceptual human-centered health monitoring and survival interface exploring how biometric telemetry, environmental indicators, and circadian tracking could support crews operating in extreme or delayed-communication environments.',
    problemOrOpportunity:
      'Long-duration spaceflight and remote off-grid environments compress physical stress, circadian disruption, and limited medical support into tight operational windows where calm, legible signal triage matters.',
    contribution:
      'Conceived the VITALIS mission framing, designed the telemetry workstation and health monitor visual concepts, and mapped potential dual-use paths toward civilian remote care.',
    technologies: ['React', 'SVG Data Visualization', 'Interface Architecture', 'Telemetry UX'],
    primaryVisual: '/images/projects/vitalis-workstation.png',
    primaryVisualAlt: 'VITALIS mission workstation visual concept in an orbital cockpit environment',
    secondaryVisual: '/images/projects/vitalis-health-monitor.png',
    secondaryVisualAlt: 'VITALIS astronaut health monitor interface concept displaying vitals and habitat status',
    emblemVisual: '/images/projects/vitalis-emblem.png',
    accent: '#00F0FF',
    layoutVariant: 'vitalis',
    liveUrl: 'https://vitalis.example.com',
    liveLabel: 'Concept Preview (Example)',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/vitalis',
    repoLabel: 'GitHub Repo (Example)',
    modalProject: {
      id: 'space-health',
      name: 'VITALIS — Space & Health',
      tagline: 'Biometric Telemetry & Interplanetary Wellness Concept',
      description:
        'A conceptual exploration into physiological monitoring, habitat awareness, and human resilience interfaces for astronauts and extreme environments.',
      category: 'Research & Experimentation',
      status: 'Research & Concept',
      image: '/images/projects/vitalis-workstation.png',
      accentColor: '#00F0FF',
      isFeatured: true,
      featuredOrder: 3,
      tags: ['Space Health', 'Health Monitoring', 'Human-Centered Systems', 'Extreme Environments'],
      technologies: ['React', 'SVG Data Visualization', 'Telemetry Interface Design', 'Tailwind CSS'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/vitalis',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/vitalis',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://vitalis.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Extreme environments impose circadian drift, isolation, and delayed ground communication, requiring clear non-intrusive health visibility.',
        solution:
          'Conceived VITALIS as an interface study synthesizing vitals, habitat conditions, and early fatigue cues into a calm mission-ready overview.',
        sustainabilityAspect:
          'Focuses on preventative human durability and minimal-overhead monitoring adaptable to remote terrestrial care.',
        keyHighlights: [
          'Conceptual astronaut health monitor interface and mission workstation visuals',
          'Integration of personal vitals alongside ambient habitat indicators',
          'Dual-use framing connecting extreme-environment design with remote triage',
        ],
      },
      isVisible: true,
    },
  },
  {
    id: 'swaflibs',
    index: '02',
    title: 'SWAFlibs',
    subtitle: 'Dynamic Character & Procedural Web Engine',
    category: 'Software & Open Source',
    status: 'Active Prototype',
    overview:
      'An open-source creative technology initiative exploring trigonometric kinematics and canvas-driven procedural characters that respond fluidly to cursor movement and viewport presence.',
    problemOrOpportunity:
      'Expressive interactive characters on the web often depend on heavy pre-rendered video files or rigid sprite sheets that inflate page payloads and cannot react organically to user input.',
    contribution:
      'Initiated the open-source architecture, implemented procedural kinematic motion prototypes in TypeScript and HTML5 Canvas, and designed a modular API footprint.',
    technologies: ['TypeScript', 'HTML5 Canvas 2D', 'Kinematic Math', 'Vite'],
    primaryVisual: '/images/projects/swaf-character.svg',
    primaryVisualAlt: 'SWAFlibs procedural wireframe character vector illustration',
    accent: '#347DFF',
    layoutVariant: 'swaflibs',
    liveUrl: 'https://swaflibs.example.com',
    liveLabel: 'Engine Sandbox (Example)',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/swaflibs',
    repoLabel: 'GitHub Repo (Example)',
    modalProject: {
      id: 'swaflibs',
      name: 'SWAFlibs',
      tagline: 'Dynamic Character & Procedural Web Engine',
      description:
        'An open-source technology initiative exploring dynamic web animation, trigonometric kinematics, and interactive character systems.',
      category: 'Software & Open Source',
      status: 'Active Prototype',
      image: '/images/projects/swaf-character.svg',
      accentColor: '#347DFF',
      isFeatured: true,
      featuredOrder: 2,
      tags: ['Open-source Development', 'Creative Technology', 'Interactive Canvas', 'Lightweight Systems'],
      technologies: ['TypeScript', 'HTML5 Canvas 2D', 'Kinematic Math', 'Vite'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/swaflibs',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/swaflibs',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://swaflibs.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Traditional web animations rely on heavy video media or static sprite sheets that cannot adapt dynamically to real-time pointer movement.',
        solution:
          'Built a procedural canvas prototype driven by trigonometric kinematics and generative vector states rather than pre-baked media.',
        sustainabilityAspect:
          'Replaces large video payloads with lightweight client-side math, reducing unnecessary data transfer.',
        keyHighlights: [
          'Procedural character kinematics responsive to viewport focal points',
          'Zero-dependency runtime experiment built in TypeScript and Canvas 2D',
          'Modular structure intended for open creative web experimentation',
        ],
      },
      isVisible: true,
    },
  },
  {
    id: 'knotique',
    index: '03',
    title: 'Knotique',
    subtitle: 'Handcrafted Crochet Brand & Made-to-Order Commerce',
    category: 'Sustainable Innovation',
    status: 'Active Prototype',
    overview:
      'A handcrafted crochet brand originating in Surat, exploring how bespoke artisanal craftsmanship, custom commissions, and zero-inventory made-to-order workflows can scale thoughtfully.',
    problemOrOpportunity:
      'Independent craft brands frequently struggle between losing personal authenticity through mass production or hitting growth ceilings with ad-hoc manual order handling.',
    contribution:
      'Shaped the brand direction, product catalogue structure (botanical florals, keepsakes, resort pieces), custom commission workflow, and storefront prototype.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'E-Commerce UX'],
    primaryVisual: '/images/projects/wildflower-bouquet.svg',
    primaryVisualAlt: 'Knotique handcrafted wildflower and lavender crochet bouquet illustration',
    secondaryVisual: '/images/projects/featured-editorial.svg',
    secondaryVisualAlt: 'Knotique atelier editorial motif illustration',
    accent: '#A66BFF',
    layoutVariant: 'knotique',
    liveUrl: 'https://knotique.example.com',
    liveLabel: 'Atelier Storefront (Example)',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/knotique',
    repoLabel: 'GitHub Repo (Example)',
    modalProject: {
      id: 'knotique',
      name: 'Knotique',
      tagline: 'Artisanal Craft & Made-to-Order Commerce',
      description:
        'A handcrafted product venture exploring creative entrepreneurship, bespoke customization, and sustainable on-demand commerce.',
      category: 'Sustainable Innovation',
      status: 'Active Prototype',
      image: '/images/projects/wildflower-bouquet.svg',
      accentColor: '#A66BFF',
      isFeatured: true,
      featuredOrder: 1,
      tags: ['Product Development', 'Handcrafted Products', 'Brand Building', 'Responsible Products'],
      technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/knotique',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/knotique',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://knotique.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Growing an artisanal craft venture while preserving bespoke quality, clear customization briefs, and zero-overstock production discipline.',
        solution:
          'Designed an editorial direct-to-consumer storefront pairing curated product collections with structured custom commission intake.',
        sustainabilityAspect:
          'Centers on lasting heirloom pieces and made-to-order batching rather than speculative pre-manufactured inventory.',
        keyHighlights: [
          'Curated catalogue spans everlasting botanical florals, keepsakes, and resort pieces',
          'Commission-first workflow aligning customer briefs with maker capacity',
          'Made-to-order philosophy designed to avoid deadstock waste',
        ],
      },
      isVisible: true,
    },
  },
];

export const secondaryWorkEntries: SecondaryWorkEntry[] = [
  {
    id: 'ai-market-intelligence',
    index: '04',
    title: 'Venture Agent Matrix',
    category: 'AI & Automation',
    status: 'In Development',
    summary:
      'An exploratory multi-agent workflow for scanning public domain discussions, clustering recurring user friction, and structuring early opportunity memos.',
    contribution: 'Agent workflow design, prompt orchestration experiments, and rubric framing.',
    visual: '/images/projects/market-agent.svg',
    liveUrl: 'https://venture-matrix.example.com',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/venture-agent-matrix',
    modalProject: {
      id: 'ai-market-intelligence',
      name: 'Venture Agent Matrix',
      tagline: 'AI-Assisted Market Opportunity Discovery',
      description:
        'An exploratory multi-agent framework designed to organize qualitative market signals and surface recurring customer pain points for venture evaluation.',
      category: 'AI & Automation',
      status: 'In Development',
      image: '/images/projects/market-agent.svg',
      accentColor: '#A66BFF',
      isFeatured: false,
      tags: ['AI Automation', 'Autonomous Agents', 'Market Intelligence', 'Opportunity Scouting'],
      technologies: ['Python', 'FastAPI', 'LLM Orchestration', 'React'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/venture-agent-matrix',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/venture-agent-matrix',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://venture-matrix.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Early-stage discovery requires sifting through fragmented user discussions to separate passing noise from repeatable unmet needs.',
        solution:
          'Prototyping specialized agent roles that gather qualitative threads, summarize recurring bottlenecks, and output structured problem briefs.',
        sustainabilityAspect:
          'Aims to test problem clarity before committing build time or capital to unexamined assumptions.',
        keyHighlights: [
          'Role-separated research, synthesis, and critique workflow prototype',
          'Structured memo output for transparent human review',
        ],
      },
      isVisible: true,
    },
  },
  {
    id: 'circular-unit-economics',
    index: '05',
    title: 'Circular Commerce Model',
    category: 'Business & Ventures',
    status: 'Research & Concept',
    summary:
      'A conceptual framework mapping how packaging lifecycle, repairability, and return loops interact with gross margins in small consumer brands.',
    contribution: 'Model structuring, lifecycle cost mapping, and margin trade-off scenarios.',
    visual: '/images/projects/circular-model.svg',
    liveUrl: 'https://circular-model.example.com',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/circular-commerce-model',
    modalProject: {
      id: 'circular-unit-economics',
      name: 'Circular Commerce Model',
      tagline: 'Sustainable Unit Economics Framework',
      description:
        'A conceptual modeling exercise aligning product longevity, repair loops, and packaging choices directly with unit economics.',
      category: 'Business & Ventures',
      status: 'Research & Concept',
      image: '/images/projects/circular-model.svg',
      accentColor: '#10B981',
      isFeatured: false,
      tags: ['Sustainable Business', 'Unit Economics', 'Lifecycle Analysis', 'Venture Strategy'],
      technologies: ['TypeScript', 'Financial Modeling Logic', 'Tailwind CSS'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/circular-commerce-model',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/circular-commerce-model',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://circular-model.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Sustainability is often isolated as a marketing expense rather than examined as part of repeat-trust and inventory economics.',
        solution:
          'Structured a framework examining how made-to-order pacing, repair options, and durable packaging affect unit cost and waste.',
        sustainabilityAspect:
          'Connects lower material churn with deliberate, smaller-batch brand operations.',
        keyHighlights: [
          'Scenario structure covering return logistics and packaging reuse',
          'Designed as a practical planning guide for emerging consumer brands',
        ],
      },
      isVisible: true,
    },
  },
  {
    id: 'bio-inspired-workflows',
    index: '06',
    title: 'Bio-Algorithmic Optimizer',
    category: 'Research & Experimentation',
    status: 'Research & Concept',
    summary:
      'Experiments applying decentralized biological routing behavior—such as Physarum polycephalum path formation—to small-network logistics questions.',
    contribution: 'Interdisciplinary concept synthesis and graph-routing prototype logic.',
    visual: '/images/projects/bio-algo.svg',
    liveUrl: 'https://bio-optimizer.example.com',
    repoUrl: 'https://github.com/bhamardiwalamadhav9108-wq/bio-algorithmic-optimizer',
    modalProject: {
      id: 'bio-inspired-workflows',
      name: 'Bio-Algorithmic Optimizer',
      tagline: 'Nature-Inspired Systems Exploration',
      description:
        'Explorations translating biological morphogenesis and adaptive nutrient-network logic into ideas for decentralized routing.',
      category: 'Research & Experimentation',
      status: 'Research & Concept',
      image: '/images/projects/bio-algo.svg',
      accentColor: '#347DFF',
      isFeatured: false,
      tags: ['Biological Systems', 'Swarm Intelligence', 'Logistics Exploration', 'Systems Thinking'],
      technologies: ['Python', 'NumPy', 'Simulation Math', 'Canvas 2D'],
      github: {
        repoName: 'bhamardiwalamadhav9108-wq/bio-algorithmic-optimizer',
        url: 'https://github.com/bhamardiwalamadhav9108-wq/bio-algorithmic-optimizer',
      },
      liveDeployment: {
        provider: 'Custom',
        url: 'https://bio-optimizer.example.com',
        isVerified: false,
      },
      caseStudy: {
        challenge:
          'Centralized routing plans can become brittle when individual nodes drop or demand shifts unexpectedly.',
        solution:
          'Explored adaptive edge-reinforcement heuristics modeled loosely after biological transport networks.',
        sustainabilityAspect:
          'Looks at how local adaptation might trim redundant hops and idle overhead.',
        keyHighlights: [
          'Conceptual bridge between biological network observation and routing math',
          'Toy-graph experiments testing how edges reinforce or prune over iterations',
        ],
      },
      isVisible: true,
    },
  },
];

export const researchJournalEntries: ResearchJournalEntry[] = [
  {
    id: 'res-ai-discovery',
    index: '01',
    domain: 'AI & Business Opportunity Discovery',
    timeframe: '2024 — Present',
    statusLabel: 'Active Inquiry',
    question:
      'How can small LLM agent workflows help founders surface genuine customer friction without amplifying synthetic noise?',
    context:
      'Early venture discovery is slow and easily biased by confirmation loops. While language models accelerate reading public discussions, raw summaries often mistake loud complaints for viable markets.',
    approach:
      'Designing separated prompt roles—gathering raw user threads, separating operational bottlenecks from feature wishlists, and requiring source traceability before drafting problem memos.',
    observations:
      'Structured decomposition produces far clearer problem briefs than open-ended brainstorming prompts, especially when constraints around buyer urgency and willingness to switch are explicit.',
    limitations:
      'Public online threads skew toward vocal early adopters and miss offline enterprise workflows; human interviews remain indispensable before building.',
    furtherExploration:
      'Testing lightweight human-in-the-loop scoring rubrics that weigh signal frequency against real switching costs.',
    tags: ['Opportunity Discovery', 'Agent Workflows', 'Problem Framing'],
  },
  {
    id: 'res-circular-models',
    index: '02',
    domain: 'Circular Business Models',
    timeframe: '2024 — Present',
    statusLabel: 'Ongoing Exploration',
    question:
      'Under what conditions do made-to-order production and repairable design strengthen unit economics for young consumer brands?',
    context:
      'Inspired by building Knotique, where every piece takes manual craft time. Standard e-commerce playbooks assume pre-manufactured stock, which exposes small brands to deadstock waste.',
    approach:
      'Mapping cost components across yarn/material sourcing, maker time, lead-time expectations, packaging durability, and post-purchase care.',
    observations:
      'When expectations around lead time are communicated as part of the craft story, customers tolerate waiting in exchange for personalization and lower waste.',
    limitations:
      'Conceptual modeling so far relies on small-batch assumptions and has not been stress-tested at high fulfillment volume or complex international return logistics.',
    furtherExploration:
      'Exploring transparent care guides and modular repair offers that keep artisanal goods in circulation longer.',
    tags: ['Circular Economy', 'Unit Economics', 'Made-to-Order'],
  },
  {
    id: 'res-space-health',
    index: '03',
    domain: 'Space Health & Extreme Environments',
    timeframe: '2025 — Present',
    statusLabel: 'Active Inquiry',
    question:
      'How should physiological and habitat telemetry be presented when human crews operate under isolation and delayed ground support?',
    context:
      'Through VITALIS, studying how microgravity, altered light cycles, and high-cognitive-load tasks affect astronaut resilience—and how similar constraints appear in remote terrestrial clinics.',
    approach:
      'Prototyping calm telemetry layouts that pair personal vitals (heart rate, SpO2, temperature, HRV) with ambient habitat variables rather than overwhelming operators with raw alarm feeds.',
    observations:
      'Separating baseline stability from subtle multi-signal drift helps make complex health status legible at a glance.',
    limitations:
      'Current work is strictly conceptual UI and systems framing—no hardware sensors, clinical trials, or aerospace flight validation have been conducted.',
    furtherExploration:
      'Investigating non-invasive sensing architectures and lightweight anomaly cues suitable for low-connectivity environments.',
    tags: ['VITALIS', 'Human Resilience', 'Telemetry Design'],
  },
  {
    id: 'res-bio-inspired',
    index: '04',
    domain: 'Bio-Inspired Systems',
    timeframe: '2023 — Present',
    statusLabel: 'Conceptual Frame',
    question:
      'What principles from biological transport networks—like slime mold morphogenesis—translate usefully to resilient software and logistics?',
    context:
      'My interest in biology and physics keeps pulling me toward systems that maintain balance without heavy central control—reinforcing active paths and pruning unused ones.',
    approach:
      'Studying academic descriptions of Physarum polycephalum path optimization alongside simple graph simulations to understand where biological heuristics outperform rigid static trees.',
    observations:
      'Local feedback loops adapt gracefully to broken links, though their convergence behavior depends heavily on tuning decay and reinforcement parameters.',
    limitations:
      'Biological metaphors break down when applied naively to human organizations or regulated supply chains where predictability and accountability matter.',
    furtherExploration:
      'Documenting clear boundaries between helpful bio-inspired heuristics and domains needing deterministic guarantees.',
    tags: ['Bio-Inspired Design', 'Adaptive Networks', 'First Principles'],
  },
  {
    id: 'res-procedural-web',
    index: '05',
    domain: 'Creative Technology & Software',
    timeframe: '2024 — Present',
    statusLabel: 'Ongoing Exploration',
    question:
      'How expressive can browser-native vector characters feel when driven purely by trigonometric kinematics instead of heavy video assets?',
    context:
      'Motivated by SWAFlibs: wanting web interfaces to feel alive and responsive to presence without shipping multi-megabyte loops that slow down mobile connections.',
    approach:
      'Experimenting with HTML5 Canvas 2D, spring interpolation, and angle-based joint constraints in TypeScript.',
    observations:
      'Even simple damped follow-through and subtle secondary motion make minimal geometry feel remarkably organic and attentive.',
    limitations:
      'Complex illustrative detail still favors dedicated vector rigs or shaders, and CPU budget must be watched carefully on low-power devices.',
    furtherExploration:
      'Refining declarative motion presets and graceful fallbacks for reduced-motion preferences.',
    tags: ['SWAFlibs', 'Kinematics', 'Web Efficiency'],
  },
];

export const ideaStudioConcepts: IdeaStudioConcept[] = [
  {
    id: 'idea-heirloom-grid',
    index: '01',
    title: 'Made-to-Order Artisanal Studio Grid',
    domain: 'Craft Commerce / Operations',
    currentStage: 'Active Prototype',
    opportunity:
      'Independent makers produce enduring, customizable goods—such as Knotique crochet florals and apparel—yet lack lightweight tooling to coordinate custom briefs without overproducing stock.',
    problem:
      'Holding finished inventory locks up working capital and creates waste, while manual DM-based custom orders break down once inquiries grow.',
    hypothesis:
      'Pairing a curated editorial storefront with structured commission intake and batch production windows allows handmade brands to stay lean and zero-overstock without sacrificing craft.',
    direction:
      'Build modular intake templates, clear lead-time communication, and simple maker dispatch tracking tailored for small craft studios.',
    actualExperiments: [
      'Designed the Knotique brand identity, product visual language, and commission concept.',
      'Mapped catalog categories spanning everlasting botanical bouquets, keepsakes, and resort pieces.',
    ],
    nextStep:
      'Test a minimal custom-order intake flow with real customer commission requests and measure fulfillment turnaround.',
  },
  {
    id: 'idea-problem-scout',
    index: '02',
    title: 'Problem-First Opportunity Scout',
    domain: 'AI Tooling / Venture Discovery',
    currentStage: 'Concept Shaping',
    opportunity:
      'Builders often start with a technology looking for a problem. Public conversations contain recurring operational frustrations waiting to be structured clearly.',
    problem:
      'Manual market scanning takes weeks and frequently collapses into subjective cherry-picking.',
    hypothesis:
      'An AI-assisted synthesis pipeline that preserves raw user quotes alongside counter-evidence can cut early research friction while keeping judgment grounded in reality.',
    direction:
      'Develop Venture Agent Matrix into a focused research notebook that links every candidate opportunity directly back to observed user pain.',
    actualExperiments: [
      'Drafted multi-role agent prompts separating signal gathering from critical evaluation.',
      'Outlined a structured opportunity memo schema for repeatable comparison.',
    ],
    nextStep:
      'Run the workflow against two narrow B2B workflow niches and validate findings through direct founder conversations.',
  },
  {
    id: 'idea-provenance-passports',
    index: '03',
    title: 'Craft Provenance & Care Passports',
    domain: 'Circular Commerce / Longevity',
    currentStage: 'Early Exploration',
    opportunity:
      'Handcrafted and durable goods carry stories, material origins, and care needs that usually disappear once the item leaves the studio.',
    problem:
      'Without clear care guidance or repair pathways, even well-made physical products wear prematurely or lose resale confidence.',
    hypothesis:
      'Attaching lightweight digital provenance notes—material details, maker story, and simple repair instructions—deepens customer attachment and extends product life.',
    direction:
      'Explore simple QR/NFC-linked care cards paired with Circular Commerce Model lifecycle scenarios.',
    actualExperiments: [
      'Sketched circular lifecycle touchpoints covering material origin, care, and repair loops.',
      'Identified packaging and care-card simplicity as key to avoiding unnecessary complexity.',
    ],
    nextStep:
      'Prototype a single digital care-and-provenance card template for bespoke Knotique pieces.',
  },
  {
    id: 'idea-vitalis-edge',
    index: '04',
    title: 'VITALIS Calm Telemetry Interface',
    domain: 'Space Health / Remote Monitoring',
    currentStage: 'Early Exploration',
    opportunity:
      'High-stress and isolated settings—from orbital habitats to remote clinics—need health interfaces that communicate trends calmly rather than flooding users with numbers.',
    problem:
      'Conventional monitoring screens prioritize dense raw telemetry over clear early-warning context and human legibility.',
    hypothesis:
      'Combining physiological vitals, sleep/recovery context, and environmental cues in one calm hierarchy improves situational awareness under stress.',
    direction:
      'Iterate on VITALIS interface studies while researching practical dual-use applications in remote preventive care.',
    actualExperiments: [
      'Created VITALIS mission workstation, health monitor concept UI, and emblem visuals.',
      'Synthesized key vitals and habitat indicators into a unified conceptual layout.',
    ],
    nextStep:
      'Explore interactive state transitions for anomaly alerts and gather feedback from engineers and healthcare practitioners.',
  },
];
