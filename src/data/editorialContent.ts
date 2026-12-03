import type { Project, ProjectCategory, ProjectDevelopmentStatus } from './projects';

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
  galleryHeading: string;
  galleryItems: { label: string; caption: string; aspect: 'wide' | 'square' | 'portrait'; src?: string }[];
  additionalHeading: string;
  additionalQuote: string;
  additionalNotes: string[];
  externalLink?: { url: string; label: string } | null;
  linkPlaceholderNote?: string;
}

export type ShowcaseProject = Omit<Project, 'category'> & {
  category: string;
  showcase?: ShowcaseDetailContent;
};

export interface FeaturedWorkEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectDevelopmentStatus;
  overview: string;
  problemOrOpportunity: string;
  contribution: string;
  technologies: string[];
  primaryPlaceholderLabel: string;
  secondaryPlaceholderLabel?: string;
  identityPlaceholderLabel?: string;
  accent: string;
  layoutVariant: 'spread-1' | 'spread-2' | 'spread-3';
  liveUrl?: string;
  liveLabel?: string;
  linkPlaceholder?: string;
  modalProject: ShowcaseProject;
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

export const featuredWorkEntries: FeaturedWorkEntry[] = [
  {
    id: 'multi-agent-ai-blogging-software',
    index: '01',
    title: 'Multi-Agent AI Blogging Software',
    subtitle: 'Placeholder Subtitle — Lorem Ipsum Dolor Sit Amet',
    category: 'AI / Software',
    status: 'In Development',
    overview:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    problemOrOpportunity:
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
    contribution:
      'Placeholder contribution summary — Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.',
    technologies: ['Placeholder Tech 01', 'Placeholder Tech 02', 'Placeholder Tech 03', 'Placeholder Tech 04'],
    primaryPlaceholderLabel: '01 / Primary Visual Placeholder',
    secondaryPlaceholderLabel: '01 / Secondary Visual Placeholder',
    identityPlaceholderLabel: 'Placeholder identity block ready for project visual replacement.',
    accent: '#38BDF8',
    layoutVariant: 'spread-1',
    linkPlaceholder: 'Placeholder for future link',
    modalProject: {
      id: 'multi-agent-ai-blogging-software',
      name: 'Multi-Agent AI Blogging Software',
      tagline: 'Placeholder Tagline — Lorem Ipsum Dolor Sit Amet',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      category: 'AI / Software',
      status: 'In Development',
      image: '',
      accentColor: '#38BDF8',
      isFeatured: true,
      featuredOrder: 1,
      tags: ['AI', 'Software', 'Placeholder'],
      technologies: ['Placeholder Stack A', 'Placeholder Stack B', 'Placeholder Stack C', 'Placeholder Stack D'],
      isVisible: true,
      showcase: {
        projectNumber: '01',
        subtitle: 'Placeholder Subtitle — Consectetur Adipiscing Elit',
        shortDescription:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
        overviewHeading: 'Overview Placeholder Heading',
        overviewParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        ],
        contextHeading: 'Project Context & Idea Placeholder',
        contextLead:
          'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.',
        contextParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.',
          'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.',
        ],
        approachHeading: 'Development & Design Approach Placeholder',
        approachIntro:
          'Placeholder summary describing architecture, experimentation, and design methodology once added manually.',
        approachPillars: [
          {
            index: '01',
            title: 'Placeholder Pillar One',
            body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum.',
          },
          {
            index: '02',
            title: 'Placeholder Pillar Two',
            body: 'Cras ultricies ligula sed magna dictum porta. Nulla porttitor accumsan tincidunt. Proin eget tortor risus.',
          },
          {
            index: '03',
            title: 'Placeholder Pillar Three',
            body: 'Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Mauris blandit aliquet elit.',
          },
        ],
        galleryHeading: 'Visual Showcase Placeholders',
        galleryItems: [
          {
            label: 'Visual Frame 01 — Hero Interface',
            caption: 'Placeholder caption — Replace with primary interface or workflow visual.',
            aspect: 'wide',
          },
          {
            label: 'Visual Frame 02 — System Architecture',
            caption: 'Placeholder caption — Secondary system detail block.',
            aspect: 'square',
          },
          {
            label: 'Visual Frame 03 — Editorial View',
            caption: 'Placeholder caption — Additional showcase canvas.',
            aspect: 'wide',
          },
        ],
        additionalHeading: 'Notes & Future Iterations',
        additionalQuote:
          '“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.”',
        additionalNotes: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis.',
          'Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede. Donec nec justo eget felis facilisis fermentum.',
        ],
        externalLink: null,
        linkPlaceholderNote: 'Placeholder for future link — External deployment URL will be added here.',
      },
    },
  },
  {
    id: 'knotique-business-manager',
    index: '02',
    title: 'Knotique Business Manager',
    subtitle: 'Placeholder Subtitle — Sed Do Eiusmod Tempor',
    category: 'Business Management / Software',
    status: 'Live',
    overview:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    problemOrOpportunity:
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
    contribution:
      'Placeholder contribution summary — Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.',
    technologies: ['Placeholder Tech 01', 'Placeholder Tech 02', 'Placeholder Tech 03', 'Placeholder Tech 04'],
    primaryPlaceholderLabel: '02 / Knotique Business Manager Visual Placeholder',
    accent: '#A66BFF',
    layoutVariant: 'spread-2',
    liveUrl: 'https://knotiquebusinessmanager.netlify.app/',
    liveLabel: 'Visit Live Project',
    modalProject: {
      id: 'knotique-business-manager',
      name: 'Knotique Business Manager',
      tagline: 'Placeholder Tagline — Business Management / Software',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      category: 'Business Management / Software',
      status: 'Live',
      image: '',
      accentColor: '#A66BFF',
      isFeatured: true,
      featuredOrder: 2,
      tags: ['Business Management', 'Software', 'Placeholder'],
      technologies: ['Placeholder Stack A', 'Placeholder Stack B', 'Placeholder Stack C', 'Placeholder Stack D'],
      liveDeployment: {
        provider: 'Netlify',
        url: 'https://knotiquebusinessmanager.netlify.app/',
        isVerified: true,
      },
      isVisible: true,
      showcase: {
        projectNumber: '02',
        subtitle: 'Placeholder Subtitle — Ut Enim Ad Minim Veniam',
        shortDescription:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
        overviewHeading: 'Overview Placeholder Heading',
        overviewParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        ],
        contextHeading: 'Project Context & Opportunity Placeholder',
        contextLead:
          'Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi.',
        contextParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
          'Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.',
        ],
        approachHeading: 'Development & Design Approach Placeholder',
        approachIntro:
          'Placeholder summary describing system workflows, interface structure, and implementation details once added manually.',
        approachPillars: [
          {
            index: '01',
            title: 'Placeholder Pillar One',
            body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In enim justo, rhoncus ut, imperdiet a, venenatis vitae.',
          },
          {
            index: '02',
            title: 'Placeholder Pillar Two',
            body: 'Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi.',
          },
          {
            index: '03',
            title: 'Placeholder Pillar Three',
            body: 'Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim.',
          },
        ],
        galleryHeading: 'Visual Showcase Placeholders',
        galleryItems: [
          {
            label: 'Visual Frame 01 — Primary Workspace',
            caption: 'Placeholder caption — Replace with primary Knotique Business Manager screen.',
            aspect: 'wide',
          },
          {
            label: 'Visual Frame 02 — Workflow Module',
            caption: 'Placeholder caption — Secondary operational detail block.',
            aspect: 'square',
          },
          {
            label: 'Visual Frame 03 — Responsive Preview',
            caption: 'Placeholder caption — Additional layout showcase block.',
            aspect: 'wide',
          },
        ],
        additionalHeading: 'Notes & Reflections Placeholder',
        additionalQuote:
          '“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero.”',
        additionalNotes: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
          'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa.',
        ],
        externalLink: {
          url: 'https://knotiquebusinessmanager.netlify.app/',
          label: 'Open Knotique Business Manager',
        },
      },
    },
  },
  {
    id: 'literate-guacamole',
    index: '03',
    title: 'Literate Guacamole',
    subtitle: 'Placeholder Subtitle — Tempor Incididunt Ut Labore',
    category: 'Software / Digital Project',
    status: 'Live',
    overview:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    problemOrOpportunity:
      'Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.',
    contribution:
      'Placeholder contribution summary — Maecenas mattis. Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor.',
    technologies: ['Placeholder Tech 01', 'Placeholder Tech 02', 'Placeholder Tech 03', 'Placeholder Tech 04'],
    primaryPlaceholderLabel: '03 / Primary Visual Placeholder',
    secondaryPlaceholderLabel: '03 / Secondary Detail',
    identityPlaceholderLabel: 'Placeholder caption — Replace with project details.',
    accent: '#347DFF',
    layoutVariant: 'spread-3',
    liveUrl: 'https://literate-guacamole-rho.vercel.app/',
    liveLabel: 'Visit Live Project',
    modalProject: {
      id: 'literate-guacamole',
      name: 'Literate Guacamole',
      tagline: 'Placeholder Tagline — Software / Digital Project',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      category: 'Software / Digital Project',
      status: 'Live',
      image: '',
      accentColor: '#347DFF',
      isFeatured: true,
      featuredOrder: 3,
      tags: ['Software', 'Digital Project', 'Placeholder'],
      technologies: ['Placeholder Stack A', 'Placeholder Stack B', 'Placeholder Stack C', 'Placeholder Stack D'],
      liveDeployment: {
        provider: 'Vercel',
        url: 'https://literate-guacamole-rho.vercel.app/',
        isVerified: true,
      },
      isVisible: true,
      showcase: {
        projectNumber: '03',
        subtitle: 'Placeholder Subtitle — Magnis Dis Parturient Montes',
        shortDescription:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        overviewHeading: 'Overview Placeholder Heading',
        overviewParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        ],
        contextHeading: 'Project Context & Idea Placeholder',
        contextLead:
          'Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus.',
        contextParagraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum.',
          'Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus.',
        ],
        approachHeading: 'Development & Design Approach Placeholder',
        approachIntro:
          'Placeholder summary describing engineering decisions, experiments, and implementation notes once added manually.',
        approachPillars: [
          {
            index: '01',
            title: 'Placeholder Pillar One',
            body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.',
          },
          {
            index: '02',
            title: 'Placeholder Pillar Two',
            body: 'Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales.',
          },
          {
            index: '03',
            title: 'Placeholder Pillar Three',
            body: 'Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis.',
          },
        ],
        galleryHeading: 'Visual Showcase Placeholders',
        galleryItems: [
          {
            label: 'Visual Frame 01 — Primary Interface',
            caption: 'Placeholder caption — Replace with Literate Guacamole main visual.',
            aspect: 'wide',
          },
          {
            label: 'Visual Frame 02 — Component Study',
            caption: 'Placeholder caption — Secondary interface study block.',
            aspect: 'square',
          },
          {
            label: 'Visual Frame 03 — Extended View',
            caption: 'Placeholder caption — Full-width showcase placeholder.',
            aspect: 'wide',
          },
        ],
        additionalHeading: 'Notes & Reflections Placeholder',
        additionalQuote:
          '“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas nec odio et ante tincidunt tempus.”',
        additionalNotes: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum.',
          'Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui.',
        ],
        externalLink: {
          url: 'https://literate-guacamole-rho.vercel.app/',
          label: 'Open Literate Guacamole',
        },
      },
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
