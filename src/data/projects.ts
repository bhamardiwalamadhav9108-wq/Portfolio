export type ProjectCategory =
  | 'Business & Ventures'
  | 'AI & Automation'
  | 'Software & Open Source'
  | 'Sustainable Innovation'
  | 'Research & Experimentation';

export type ProjectDevelopmentStatus =
  | 'Live'
  | 'Active Prototype'
  | 'In Development'
  | 'Research & Concept'
  | 'Archived / Reference';

export interface ProjectGitHub {
  repoName: string;
  url: string;
  hasReadme?: boolean;
  branch?: string;
}

export interface ProjectLiveDeployment {
  provider: 'Netlify' | 'Vercel' | 'Custom' | 'Production';
  url: string;
  isVerified: boolean;
}

export interface ProjectCaseStudySection {
  challenge?: string;
  solution?: string;
  businessImpact?: string;
  sustainabilityAspect?: string;
  keyHighlights?: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  shortDescription?: string;
  category: ProjectCategory;
  status: ProjectDevelopmentStatus;
  image: string;
  accentColor: string;
  isFeatured: boolean;
  featuredOrder?: number;
  tags: string[];
  technologies: string[];
  github?: ProjectGitHub;
  liveDeployment?: ProjectLiveDeployment;
  documentationUrl?: string;
  caseStudy?: ProjectCaseStudySection;
  isVisible: boolean;
}

export const projectsData: Project[] = [
  {
    id: 'knotique',
    name: 'Knotique',
    tagline: 'Artisanal Luxury & Responsible Commerce',
    description: 'A handcrafted product venture exploring creative entrepreneurship, bespoke customization, and sustainable on-demand commerce.',
    shortDescription: 'A handcrafted crochet brand from Surat to global markets.',
    category: 'Sustainable Innovation',
    status: 'Active Prototype',
    image: '/images/projects/wildflower-bouquet.svg',
    accentColor: '#A66BFF',
    isFeatured: true,
    featuredOrder: 1,
    tags: [
      'Product Development',
      'Handcrafted Products',
      'Brand Building',
      'E-commerce Architecture',
      'Responsible Products'
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Stripe Integration'],
    caseStudy: {
      challenge: 'Scaling an artisanal brand while preserving authentic bespoke craftsmanship, personalized order commissions, and transparent ethical sourcing.',
      solution: 'Architected a digital direct-to-consumer platform that unites custom catalogue curation, localized artisan fulfillment pipelines, and an editorial visual identity.',
      businessImpact: 'Validated bespoke pricing models and customer demand across bridal collections, botanical bouquets, and bespoke gifting niches.',
      sustainabilityAspect: 'Emphasizes heirloom keepsakes over disposable items, zero-inventory made-to-order production cycles, and mindful material sourcing.',
      keyHighlights: [
        'Curated catalogue featuring botanical florals and custom heirloom pieces',
        'Direct custom commission pipeline connecting clients with maker briefs',
        'Zero-waste operational philosophy driven by on-demand production batches'
      ]
    },
    isVisible: true
  },
  {
    id: 'swaflibs',
    name: 'SWAFlibs',
    tagline: 'Dynamic Character & Procedural Web Engine',
    description: 'An open-source technology initiative exploring dynamic web animation, trigonometric kinematics, and interactive character systems.',
    shortDescription: 'A web animation framework for dynamic characters.',
    category: 'Software & Open Source',
    status: 'Active Prototype',
    image: '/images/projects/swaf-character.svg',
    accentColor: '#347DFF',
    isFeatured: true,
    featuredOrder: 2,
    tags: [
      'Open-source Development',
      'Creative Technology',
      'Software Architecture',
      'Interactive Canvas',
      'Lightweight Systems'
    ],
    technologies: ['TypeScript', 'HTML5 Canvas 2D', 'Kinematic Math', 'WebGL / Shaders', 'Vite'],
    caseStudy: {
      challenge: 'Traditional web animations rely either on heavy video media or rigid sprite sheets that cannot react dynamically to real-time cursor vectors.',
      solution: 'Engineered a lightweight procedural animation engine utilizing trigonometric kinematics, canvas acceleration, and generative character states.',
      businessImpact: 'Empowers web builders to deploy expressive interactive mascots with sub-millisecond frame times and minimal bandwidth consumption.',
      sustainabilityAspect: 'Replaces multi-megabyte video assets with mathematical vector code (<35KB bundle), significantly reducing data transfer and carbon footprint.',
      keyHighlights: [
        'Procedural character kinematics that dynamically track viewport focal points',
        'Extremely lightweight footprint requiring zero video or heavy raster assets',
        'Modular developer API with zero third-party runtime dependencies'
      ]
    },
    isVisible: true
  },
  {
    id: 'space-health',
    name: 'Space & Health',
    tagline: 'Biometric Telemetry & Interplanetary Wellness',
    description: 'Exploring technology-driven physiological monitoring, sensory micro-variations, and human resilience architectures for space exploration.',
    shortDescription: 'Concepts for astronaut wellness and interplanetary survival.',
    category: 'Research & Experimentation',
    status: 'Research & Concept',
    image: '/images/projects/vitalis-workstation.png',
    accentColor: '#00F0FF',
    isFeatured: true,
    featuredOrder: 3,
    tags: [
      'Space Health',
      'Health Monitoring',
      'Human-Centered Systems',
      'Extreme Environments',
      'Biometric Telemetry'
    ],
    technologies: ['React', 'SVG Data Visualization', 'Physiological Anomaly Models', 'Tailwind CSS'],
    caseStudy: {
      challenge: 'Long-duration microgravity expeditions induce circadian disruption, cardiovascular remodeling, and cognitive fatigue requiring real-time autonomous non-invasive monitoring.',
      solution: 'Conceived VITALIS — an intelligent biometric telemetry interface synthesizing physiological vitals, sensory micro-variations, and predictive fatigue anomalies.',
      businessImpact: 'Translates extreme-environment space medical telemetry research into dual-use civilian applications for remote healthcare and high-stress operational monitoring.',
      sustainabilityAspect: 'Promotes preventative human durability, minimal mass payloads, and resilient closed-loop life support architectures.',
      keyHighlights: [
        'Astronaut telemetry interface synthesizing cardiac, oxygenation, and cognitive metrics',
        'Dual-use commercialization roadmap bridging aerospace research to remote healthcare',
        'Predictive stress heuristics designed for delayed communications regimes'
      ]
    },
    isVisible: true
  },
  {
    id: 'ai-market-intelligence',
    name: 'VENTURE AGENT MATRIX',
    tagline: 'Autonomous Market Opportunity Discovery',
    description: 'An AI-driven autonomous agent framework designed to crawl emerging industry verticals, evaluate unit economics, and synthesize competitive vulnerabilities.',
    category: 'AI & Automation',
    status: 'In Development',
    image: '/images/projects/market-agent.svg',
    accentColor: '#A66BFF',
    isFeatured: false,
    tags: [
      'AI Automation',
      'Autonomous Agents',
      'Market Intelligence',
      'Opportunity Scouting',
      'LLM Orchestration'
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'Vector Embeddings', 'React'],
    caseStudy: {
      challenge: 'Early-stage founders spend hundreds of manual hours scraping niche forums and market reports to evaluate market size and competitor fragility.',
      solution: 'Engineered a multi-agent orchestration pipeline using autonomous web agents that synthesize unstructured customer complaints into quantified venture opportunity scores.',
      businessImpact: 'Reduces initial market validation lead-time from weeks to under 48 hours for new business hypotheses.',
      sustainabilityAspect: 'Prevents wasteful capital deployment by mathematically validating sustainable product-market fit before physical resources are consumed.',
      keyHighlights: [
        'Multi-agent role specialization (Critic, Financial Analyst, Field Researcher)',
        'Automated TAM/SAM estimation and competitive vulnerability index',
        'Direct export to structured venture hypothesis memos'
      ]
    },
    isVisible: true
  },
  {
    id: 'circular-unit-economics',
    name: 'CIRCULAR COMMERCE MODEL',
    tagline: 'Sustainable Unit Economics Framework',
    description: 'A quantitative modeling toolkit that aligns environmental lifecycle metrics directly with financial gross margins for digital consumer brands.',
    category: 'Business & Ventures',
    status: 'Research & Concept',
    image: '/images/projects/circular-model.svg',
    accentColor: '#10B981',
    isFeatured: false,
    tags: [
      'Sustainable Business',
      'Unit Economics',
      'Financial Modeling',
      'Lifecycle Analysis',
      'Venture Strategy'
    ],
    technologies: ['TypeScript', 'Financial Modeling Algorithms', 'Data Visualization', 'Tailwind'],
    caseStudy: {
      challenge: 'Businesses frequently treat sustainability as an added cost center rather than an inherent driver of customer retention and operational margin.',
      solution: 'Designed a dynamic financial modeling tool integrating closed-loop return loops, packaging lifecycle optimizations, and customer lifetime value (LTV) multipliers.',
      businessImpact: 'Demonstrated up to 24% uplift in customer repurchase rates when brands implement transparent circular trade-in mechanisms.',
      sustainabilityAspect: 'Directly couples carbon reduction and material reuse with bottom-line enterprise valuation.',
      keyHighlights: [
        'Dynamic unit economics simulator accounting for return logistics',
        'Predictive LTV models factoring in sustainable customer affinity',
        'Open downloadable model guidelines for emerging founders'
      ]
    },
    isVisible: true
  },
  {
    id: 'bio-inspired-workflows',
    name: 'BIO-ALGORITHMIC OPTIMIZER',
    tagline: 'Nature-Inspired Systems Engineering',
    description: 'Explorations in applying biological morphogenesis, mycelial routing, and swarm algorithms to optimize business logistics and digital networks.',
    category: 'Research & Experimentation',
    status: 'Research & Concept',
    image: '/images/projects/bio-algo.svg',
    accentColor: '#347DFF',
    isFeatured: false,
    tags: [
      'Biological Systems',
      'Swarm Intelligence',
      'Logistics Optimization',
      'Algorithmic Research',
      'Systems Thinking'
    ],
    technologies: ['Python', 'NumPy', 'Simulation Math', 'Interactive 2D Canvas'],
    caseStudy: {
      challenge: 'Centralized decision networks in multi-location inventory chains are prone to single-point bottlenecks and excessive energy overhead.',
      solution: 'Simulated decentralized agent negotiation models inspired by slime mold (Physarum polycephalum) nutrient pathways to dynamically route resources.',
      businessImpact: 'Proved resilience under sudden supply shocks with up to 18% reduction in route latency.',
      sustainabilityAspect: 'Minimizes transit miles and idle computational cycles by mirroring organic energy-minimizing adaptations.',
      keyHighlights: [
        'Biological algorithm applied to decentralized routing matrices',
        'Tested against stochastic perturbation and delivery node drops',
        'Interdisciplinary synthesis bridging biology with computational operations'
      ]
    },
    isVisible: true
  },
  {
    id: 'literate-guacamole',
    name: 'Literate Guacamole',
    tagline: 'Interactive Web Experience',
    description: 'A web-based digital experience built to explore creative frontend development and interactive web design.',
    shortDescription: 'An interactive web experience.',
    category: 'Software & Open Source',
    status: 'Live',
    image: '/images/projects/literate-guacamole.png',
    accentColor: '#A66BFF',
    isFeatured: false,
    tags: [
      'Web Development',
      'Frontend',
      'Interactive Design',
      'Creative Development'
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    liveDeployment: {
      provider: 'Netlify',
      url: 'https://literate-guacamole-rho.vercel.app/',
      isVerified: true
    },
    caseStudy: {
      keyHighlights: [
        'Interactive web experience',
        'Frontend implementation',
        'Exploration of web design and development'
      ]
    },
    isVisible: true
  },
];
