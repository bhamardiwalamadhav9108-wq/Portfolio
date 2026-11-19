export interface ProjectCaseStudy {
  challenge: string;
  solution: string;
  businessImpact: string;
  sustainabilityAspect: string;
  techStack: string[];
  keyHighlights: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Business & Ventures' | 'AI & Automation' | 'Sustainable Products' | 'Software & Open Source' | 'Research & Experimentation';
  image: string;
  accentColor: string;
  isFeatured: boolean;
  featuredOrder?: number;
  tags: string[];
  destinationUrl?: string;
  destinationLabel: string;
  caseStudy: ProjectCaseStudy;
}

export const projectsData: Project[] = [
  {
    id: 'knotique',
    name: 'KNOTIQUE',
    tagline: 'Artisanal Luxury & Responsible Commerce',
    description: 'A handcrafted product venture exploring creative entrepreneurship, customization, and sustainable product opportunities.',
    category: 'Sustainable Products',
    image: '/images/projects/wildflower-bouquet.svg',
    accentColor: '#A66BFF',
    isFeatured: true,
    featuredOrder: 1,
    tags: [
      'Product Development',
      'Handcrafted Products',
      'Brand Building',
      'E-commerce',
      'Creative Entrepreneurship',
      'Responsible Products'
    ],
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'Explore Brand & Commerce Prototype',
    caseStudy: {
      challenge: 'Scaling an authentic artisanal micro-brand while maintaining heirloom production quality, personalized custom orders, and transparent supply ethics.',
      solution: 'Developed a digital-first direct-to-consumer architecture combining customized product cataloging, localized maker fulfillment workflows, and an elegant editorial visual identity.',
      businessImpact: 'Validated bespoke pricing models and customer demand across bridal collections, botanical bouquets, and bespoke gifting niches.',
      sustainabilityAspect: 'Emphasizes long-lasting heirloom keepsakes over disposable fast-craft items, zero-inventory made-to-order production cycles, and mindful material sourcing.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Stripe Integration'],
      keyHighlights: [
        'Curated catalogue featuring bridal botanicals & custom heirloom pieces',
        'Direct custom inquiry pipeline streamlining artisan-to-client commission briefs',
        'Zero-waste operational philosophy driven by on-demand production batches'
      ]
    }
  },
  {
    id: 'swaflibs',
    name: 'SWAFLIBS',
    tagline: 'Dynamic Character & Procedural Web Engine',
    description: 'An open-source technology initiative exploring dynamic web animation and interactive character systems.',
    category: 'Software & Open Source',
    image: '/images/projects/swaf-character.svg',
    accentColor: '#347DFF',
    isFeatured: true,
    featuredOrder: 2,
    tags: [
      'Open-source Development',
      'Creative Technology',
      'Software Architecture',
      'AI-Assisted Development',
      'Interactive Digital Experiences'
    ],
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'View GitHub Repository & Demos',
    caseStudy: {
      challenge: 'Traditional web animation systems are either CPU-heavy video assets or rigid sprite sheets that cannot react dynamically to real-time user intent and cursor vectors.',
      solution: 'Built a lightweight 2D procedural rendering library utilizing trigonometric kinematics, canvas acceleration, and AI-assisted generative character state models.',
      businessImpact: 'Empowers web builders and creators to integrate lightweight, high-emotion interactive brand mascots with sub-millisecond frame times.',
      sustainabilityAspect: 'Drastically reduces bandwidth consumption by replacing heavy pre-rendered video assets with mathematical vector code (<35KB total bundle).',
      techStack: ['TypeScript', 'HTML5 Canvas', 'Kinematic Math', 'WebGL / Shader GLSL', 'Vite'],
      keyHighlights: [
        'Procedural character kinematics that follow viewport focal points',
        'Extremely lightweight footprint requiring zero bulky GIF/video media',
        'Developer-first API with zero external runtime dependencies'
      ]
    }
  },
  {
    id: 'space-health',
    name: 'SPACE & HEALTH (VITALIS)',
    tagline: 'Biometric Telemetry & Interplanetary Wellness',
    description: 'Exploring technology-driven health monitoring and human wellness systems for space environments.',
    category: 'Research & Experimentation',
    image: '/images/projects/vitalis-health-monitor.png',
    accentColor: '#00F0FF',
    isFeatured: true,
    featuredOrder: 3,
    tags: [
      'Space Health',
      'Health Monitoring',
      'Human-Centered Technology',
      'Research & Experimentation',
      'Interplanetary Survival Concepts'
    ],
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'Inspect Telemetry Architecture',
    caseStudy: {
      challenge: 'Long-duration microgravity expeditions induce circadian disruption, cardiovascular remodeling, and cognitive fatigue requiring real-time autonomous non-invasive monitoring.',
      solution: 'Conceived VITALIS — an intelligent biometric telemetry dashboard interface that tracks physiological vitals, sensory micro-variations, and predictive fatigue anomalies.',
      businessImpact: 'Translates extreme-environment space medical telemetry research into dual-use civilian applications for remote healthcare and high-stress operational monitoring.',
      sustainabilityAspect: 'Promotes preventative human durability and resilient closed-loop life support architectures.',
      techStack: ['React', 'SVG Data Visualization', 'Physiological Anomaly Models', 'Tailwind CSS'],
      keyHighlights: [
        'Astronaut telemetry interface synthesizing cardiac, oxygenation, and cognitive metrics',
        'Dual-use commercialization roadmap bridging aerospace research to tele-health',
        'Predictive stress heuristics designed for delayed communications regimes'
      ]
    }
  },
  {
    id: 'ai-market-intelligence',
    name: 'VENTURE AGENT MATRIX',
    tagline: 'Autonomous Market Opportunity Discovery',
    description: 'An AI-driven autonomous agent framework designed to crawl emerging industry verticals, evaluate unit economics, and synthesize competitive gaps.',
    category: 'AI & Automation',
    image: '/images/projects/market-agent.svg',
    accentColor: '#A66BFF',
    isFeatured: false,
    tags: [
      'AI Automation',
      'Intelligent Agents',
      'Market Research',
      'Opportunity Scouting',
      'LLM Orchestration'
    ],
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'Review Agent Architecture',
    caseStudy: {
      challenge: 'Early-stage founders spend hundreds of manual hours scraping niche forums and market reports to evaluate market size and competitor fragility.',
      solution: 'Engineered a multi-agent orchestration pipeline using autonomous web agents that synthesize unstructured customer complaints into quantified venture opportunity scores.',
      businessImpact: 'Reduces initial market validation lead-time from weeks to under 48 hours for new business hypotheses.',
      sustainabilityAspect: 'Prevents wasteful capital deployment by mathematically validating sustainable product-market fit before physical resources are consumed.',
      techStack: ['Python', 'LangChain', 'OpenAI API', 'Vector DB', 'FastAPI'],
      keyHighlights: [
        'Multi-agent role specialization (Critic, Financial Analyst, Field Researcher)',
        'Automated TAM/SAM estimation and competitive vulnerability index',
        'Direct export to structured venture hypothesis memos'
      ]
    }
  },
  {
    id: 'circular-unit-economics',
    name: 'CIRCULAR COMMERCE MODEL',
    tagline: 'Sustainable Unit Economics Framework',
    description: 'A quantitative modeling toolkit that aligns environmental impact metrics directly with financial gross margins for digital consumer brands.',
    category: 'Business & Ventures',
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
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'Access Model Blueprint',
    caseStudy: {
      challenge: 'Businesses frequently treat sustainability as an added cost center rather than an inherent driver of customer retention and operational margin.',
      solution: 'Designed a dynamic financial modeling tool integrating closed-loop return loops, packaging lifecycle optimizations, and customer lifetime value (LTV) multipliers.',
      businessImpact: 'Demonstrated up to 24% uplift in customer repurchase rates when brands implement transparent circular trade-in mechanisms.',
      sustainabilityAspect: 'Directly couples carbon reduction and material reuse with bottom-line enterprise valuation.',
      techStack: ['TypeScript', 'Financial Modeling Algorithms', 'Data Visualization', 'Tailwind'],
      keyHighlights: [
        'Dynamic unit economics simulator accounting for return logistics',
        'Predictive LTV models factoring in sustainable customer affinity',
        'Open downloadable model guidelines for emerging founders'
      ]
    }
  },
  {
    id: 'bio-inspired-workflows',
    name: 'BIO-ALGORITHMIC OPTIMIZER',
    tagline: 'Nature-Inspired Systems Engineering',
    description: 'Explorations in applying biological morphogenesis, mycelial routing, and swarm algorithms to optimize business logistics and digital networks.',
    category: 'Research & Experimentation',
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
    destinationUrl: 'https://github.com/madhavbhamardiwala',
    destinationLabel: 'View Research Notebook',
    caseStudy: {
      challenge: 'Centralized decision networks in multi-location inventory chains are prone to single-point bottlenecks and excessive energy overhead.',
      solution: 'Simulated decentralized agent negotiation models inspired by slime mold (Physarum polycephalum) nutrient pathways to dynamically route resources.',
      businessImpact: 'Proved resilience under sudden supply shocks with up to 18% reduction in route latency.',
      sustainabilityAspect: 'Minimizes transit miles and idle computational cycles by mirroring organic energy-minimizing adaptations.',
      techStack: ['Python', 'NumPy', 'Simulation Math', 'Interactive 2D Canvas'],
      keyHighlights: [
        'Biological algorithm applied to decentralized routing matrices',
        'Tested against stochastic perturbation and delivery node drops',
        'Interdisciplinary synthesis bridging biology with computational operations'
      ]
    }
  }
];
