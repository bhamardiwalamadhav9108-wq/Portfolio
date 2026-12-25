export type ProjectCategory =
  | 'AI & Intelligent Systems'
  | 'Software & Web Development'
  | 'Business & Digital Commerce'
  | 'Experiments & Concepts';

export type ProjectDevelopmentStatus =
  | 'Live'
  | 'In Development'
  | 'Prototype'
  | 'Concept';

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

export interface StructuredCaseStudyDetail {
  statusLabel: string;
  implementedScope: string[];
  plannedScope: string[];
  problem: string;
  vision: string;
  personalContribution: string;
  architecture: string;
  stackRationale: string;
  challenges: string;
  validationEvidence: string;
  resultsAndFutureDirection: string;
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
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryLabel?: string;
  identityCaption?: string;
  accentColor: string;
  isFeatured: boolean;
  featuredOrder?: number;
  layoutVariant?: 'spread-1' | 'spread-2' | 'spread-3';
  tags: string[];
  technologies: string[];
  repoUrl?: string;
  liveDeployment?: ProjectLiveDeployment;
  caseStudy?: ProjectCaseStudySection;
  caseStudyDetail?: StructuredCaseStudyDetail;
  showcase: ShowcaseDetailContent;
  isVisible: boolean;
}

export const projectsData: Project[] = [
  {
    id: 'multi-agent-ai-content-infrastructure',
    index: '01',
    name: 'Multi-Agent AI Content Infrastructure',
    tagline: 'Modular Multi-Agent Pipeline for Structured Editorial Publishing',
    description:
      'An exploration of multi-agent AI architecture for structured content creation. Specialized Node.js agents coordinate keyword research, editorial framing, drafting, humanization, SEO validation, and CMS publishing prep.',
    shortDescription:
      'Multi-agent content workflow connecting research, SEO, drafting, and publishing prep.',
    problemOrOpportunity:
      'Single-prompt article generation produces generic tone, weak SEO alignment, and fabricated citations. Breaking editorial production into dedicated agent passes creates inspectable quality gates.',
    contribution:
      'Designed and implemented the Node.js CLI orchestrator, 12+ sequential agent prompts, multi-provider LLM fallback waterfall, and CMS/social export formatters.',
    category: 'AI & Intelligent Systems',
    status: 'In Development',
    image: '/images/projects/multi-agent-content.svg',
    imageAlt:
      'Architecture diagram of the Multi-Agent AI Content Infrastructure showing six pipeline stages and a multi-provider LLM waterfall',
    secondaryImage: '/images/projects/market-agent.svg',
    secondaryLabel: 'Agent Role Topology & Multi-LLM Waterfall',
    identityCaption:
      'CLI pipeline under active iteration: research, editorial strategy, humanization, SEO scoring, and WordPress/Blogger formatting.',
    accentColor: '#38BDF8',
    isFeatured: true,
    featuredOrder: 1,
    layoutVariant: 'spread-1',
    tags: [
      'Multi-Agent Systems',
      'Editorial Automation',
      'SEO Engineering',
      'LLM Orchestration',
    ],
    technologies: [
      'Node.js',
      'JavaScript',
      'Gemini / Groq / Ollama',
      'Cheerio',
      'WordPress REST API',
    ],
    caseStudy: {
      challenge:
        'Single-pass LLM writing struggles to combine current web context, consistent editorial voice, strict HTML structure, and verified external citations.',
      solution:
        'Built terminal-driven sequential pipelines separating Research, Editorial Strategy, Writer, Modernizer, Humanizer, SEO Optimizer, Reference, Style, Mistake Checker, SEO Score, Fixer, and HTML Converter stages.',
      sustainabilityAspect:
        'Includes a provider waterfall (Gemini -> Groq -> OpenRouter -> local Ollama) to reduce reliance on a single API quota.',
      keyHighlights: [
        'Implemented Node.js CLI pipelines with JSON-LD schema injection and WordPress/Blogger export',
        'Separate QA passes for banned AI clichés, heading hierarchy, and citation formatting',
        'Currently operated locally via CLI with human topic selection and approval steps',
      ],
    },
    showcase: {
      projectNumber: '01',
      subtitle: 'Modular Multi-Agent Pipeline for Structured Content Workflows',
      shortDescription:
        'A multi-agent Node.js CLI system built to explore how specialized AI stages can collaborate across keyword research, drafting, quality checks, SEO preparation, and multi-channel formatting.',
      overviewHeading: 'Specialized Agents Instead of One Prompt',
      overviewParagraphs: [
        'Multi-Agent AI Content Infrastructure grew out of building practical publishing workflows across multiple topical blog pipelines. Rather than asking one prompt to research, outline, write, optimize, and proofread simultaneously, the system splits editorial production into distinct agent roles.',
        'The current codebase runs as a terminal-based Node.js workflow that orchestrates autocomplete keyword research, web context retrieval, strategy selection, HTML drafting, quality auditing, SEO scoring, and draft delivery to WordPress, Blogger formats, and Telegram.',
      ],
      contextHeading: 'Implemented Pipeline vs. Future Roadmap',
      contextLead:
        'Clear boundaries between what already runs in Node.js today and what remains exploratory.',
      contextParagraphs: [
        'Implemented functionality includes sequential CLI agent modules (Research, Editorial Strategy, Article Writer, Modernizer, Humanizer, SEO Optimizer, Reference & Citations, Style Formatter, Mistake Checker, SEO Score Checker, Fixer, and HTML Converter), social post draft generation, and multi-provider LLM fallback across Gemini, Groq, OpenRouter, and local Ollama.',
        'What is not yet built is a hosted multi-tenant web dashboard or fully hands-off autonomous operation. Today it operates as a developer-operated CLI pipeline with environment configuration, manual topic prompts or approval steps, and ongoing quality tuning.',
      ],
      approachHeading: 'Pipeline Architecture',
      approachIntro:
        'Each stage inspects and transforms structured outputs before passing artifacts downstream.',
      approachPillars: [
        {
          index: '01',
          title: 'Research & Strategy',
          body: 'Gathers Google/DuckDuckGo autocomplete suggestions and web snippets, then selects an editorial profile before drafting begins.',
        },
        {
          index: '02',
          title: 'Iterative Critique & Polish',
          body: 'Dedicated Mistake Checker, cliché/originality auditor, and 5-dimension SEO Scorer produce structured diagnostics consumed by a final Fixer pass.',
        },
        {
          index: '03',
          title: 'Resilient Model Waterfall',
          body: 'Routes generation across Gemini, Groq, OpenRouter, and local Ollama models while formatting WordPress REST payloads, JSON-LD schemas, and social summaries.',
        },
      ],
      galleryHeading: 'System Architecture & Flow',
      galleryItems: [
        {
          label: 'Pipeline Topology',
          caption:
            'Six-stage editorial workflow connecting keyword discovery, drafting, SEO checks, and CMS formatting.',
          aspect: 'wide',
          src: '/images/projects/multi-agent-content.svg',
        },
        {
          label: 'Agent Graph Concept',
          caption:
            'Role-separated agent topology for research, critique, and downstream distribution prep.',
          aspect: 'square',
          src: '/images/projects/market-agent.svg',
        },
      ],
      additionalHeading: 'Current Scope & Next Iterations',
      additionalQuote:
        '“Splitting generation from auditing makes AI output inspectable instead of opaque.”',
      additionalNotes: [
        'Active development focuses on tighter factual citation verification, cleaner checkpoint recovery, and evaluating which quality checks truly improve readability.',
        'There is no public live SaaS interface yet; the software runs locally as an internal builder workflow.',
      ],
      externalLink: null,
      statusNote: 'CLI Prototype in Active Development — No Public SaaS URL',
    },
    isVisible: true,
  },
  {
    id: 'knotique-business-manager',
    index: '02',
    name: 'Knotique Business Manager',
    tagline: 'Operations & Production Portal for Handmade Crochet Commerce',
    description:
      'A live full-stack web application built for managing a handmade crochet products business—uniting production tracking, raw material inventory, worker wage payouts, BOM costing, and multi-platform CSV order imports.',
    shortDescription:
      'Live operations portal managing production, inventory, workers, costing, and orders.',
    problemOrOpportunity:
      'Handmade product businesses rely on scattered spreadsheets to track yarn inventory, artisan piece rates, marketplace commissions, and multi-channel orders across Flipkart, Amazon, Etsy, and Meesho.',
    contribution:
      'Architected the React portal, Express/Knex API backend, Bill-of-Materials costing logic, CSV platform auto-detection, and role-based Admin/Vendor/Sub-Vendor workspace flows.',
    category: 'Business & Digital Commerce',
    status: 'Live',
    image: '/images/projects/knotique-manager.svg',
    imageAlt:
      'Knotique Business Manager portal interface graphic highlighting Orders, Production, Materials, Workers, Analytics, and Reports modules',
    accentColor: '#34D399',
    isFeatured: true,
    featuredOrder: 2,
    layoutVariant: 'spread-2',
    tags: [
      'Business Software',
      'Operations Portal',
      'Inventory & BOM',
      'E-Commerce Ops',
    ],
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js / Express',
      'SQLite / Knex.js',
    ],
    repoUrl: 'https://github.com/knotiqueoffic-max/nsfb-9108',
    liveDeployment: {
      provider: 'Netlify',
      url: 'https://knotiquebusinessmanager.netlify.app/',
      label: 'Open Live Portal',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Artisanal crochet operations require connecting raw yarn consumption, artisan labor logs, and multi-marketplace order sheets in one accurate costing workflow.',
      solution:
        'Built an authenticated workspace portal covering six operational modules—Orders, Production, Analytics, Materials, Workers, and Reports—with automatic CSV format recognition and PDF packing slips.',
      sustainabilityAspect:
        'Helps small craft workshops track exact material consumption and avoid yarn over-purchasing or unbilled production bottlenecks.',
      keyHighlights: [
        'Deployed live on Netlify with role-based onboarding for Admin, Vendor, and Sub-Vendor accounts',
        'Supports multi-platform CSV order imports (Flipkart, Meesho, Amazon, Etsy, Myntra)',
        'BOM recipe costing, automatic raw material deduction, and Excel/PDF export tools',
      ],
    },
    showcase: {
      projectNumber: '02',
      subtitle: 'Operations Portal for Handmade Craft & Multi-Channel Commerce',
      shortDescription:
        'A deployed business management application built to centralize production, raw materials, artisan payouts, unit costing, and marketplace orders in one place.',
      overviewHeading: 'Built for Craft Workshop Reality',
      overviewParagraphs: [
        'Knotique Business Manager was built specifically around the operational workflow of a handmade crochet products business. Unlike generic retail tools, handmade commerce depends on tracking raw material batches, artisan production logs, and bill-of-materials recipes per piece.',
        'The live application opens into a workspace authentication and role-based signup portal supporting hierarchical Admin, Vendor, and Sub-Vendor roles across six core areas: Orders, Production, Analytics, Materials, Workers, and Reports.',
      ],
      contextHeading: 'Business Problem & Operational Fit',
      contextLead:
        'Replacing fragmented order sheets and manual wage calculations with connected unit economics.',
      contextParagraphs: [
        'Selling handmade goods across multiple marketplaces introduces varying commission fees, inconsistent CSV export schemas, and delays between production completion and stock updates.',
        'By building BOM recipes directly into the product catalog and tying daily worker production logs to automatic material deductions, workshop owners get clearer visibility into actual cost of goods sold (COGS) and low-stock thresholds.',
      ],
      approachHeading: 'Implemented Modules & Architecture',
      approachIntro:
        'Full-stack React and Express architecture deployed with Netlify reverse-proxying for seamless API routing.',
      approachPillars: [
        {
          index: '01',
          title: 'Multi-Platform Order Ingestion',
          body: 'Auto-detects CSV column schemas from Flipkart, Meesho, Amazon, Etsy, and Myntra while skipping duplicate external order IDs and generating PDF packing slips.',
        },
        {
          index: '02',
          title: 'Production, BOM & Payouts',
          body: 'Logs daily artisan production entries, deducts raw yarn/materials via product BOM recipes, and calculates worker wages.',
        },
        {
          index: '03',
          title: 'Hierarchical Role Workspaces',
          body: 'Multi-step onboarding flow for Admin owners, Vendors, and Sub-Vendors backed by JWT authentication, Zustand state, and Knex/SQLite persistence.',
        },
      ],
      galleryHeading: 'Portal Overview',
      galleryItems: [
        {
          label: 'Portal Architecture',
          caption:
            'Split-panel interface and six core workspace modules available in Knotique Business Manager.',
          aspect: 'wide',
          src: '/images/projects/knotique-manager.svg',
        },
        {
          label: 'Artisanal Product Context',
          caption:
            'Handmade crochet product domain motivating BOM costing and made-to-order workshop tracking.',
          aspect: 'square',
          src: '/images/projects/wildflower-bouquet.svg',
        },
      ],
      additionalHeading: 'Access & Deployment Notes',
      additionalQuote:
        '“Small-batch handmade brands need operational clarity just as much as storefronts.”',
      additionalNotes: [
        'The live web application at knotiquebusinessmanager.netlify.app handles login, Google sign-in integration, and multi-step workspace creation for Admin, Vendor, and Sub-Vendor accounts.',
        'Workspace dashboards and operational reports live behind account authentication.',
      ],
      externalLink: {
        url: 'https://knotiquebusinessmanager.netlify.app/',
        label: 'Visit Knotique Business Manager',
      },
    },
    isVisible: true,
  },
  {
    id: 'literate-guacamole',
    index: '03',
    name: 'Literate Guacamole',
    tagline: 'Editorial Resort — Handcrafted Swimwear Storefront Build',
    description:
      'A live static e-commerce web development project presenting Editorial Resort, a handcrafted crochet swimwear and resortwear storefront with category filtering, dual top/bottom sizing, shopping bag state, and bespoke fitting forms.',
    shortDescription:
      'Live artisanal crochet swimwear storefront exploring frontend craft and UX.',
    problemOrOpportunity:
      'Standard e-commerce templates treat two-piece swimwear as single-size SKUs and rely on heavy client frameworks for straightforward storefront interactions.',
    contribution:
      'Built the multi-page semantic HTML5/CSS3/vanilla JS storefront, independent top-and-bottom size selection logic, persistent bag drawer, and Node.js Sharp image pipeline.',
    category: 'Software & Web Development',
    status: 'Live',
    image: '/images/projects/literate-guacamole.png',
    imageAlt:
      'Handcrafted cream crochet resortwear outfit featured in the Literate Guacamole Editorial Resort storefront',
    accentColor: '#A66BFF',
    isFeatured: true,
    featuredOrder: 3,
    layoutVariant: 'spread-3',
    tags: [
      'Frontend Engineering',
      'E-Commerce UX',
      'Static Site',
      'Vanilla JavaScript',
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Sharp Image Pipeline',
      'Vercel',
    ],
    liveDeployment: {
      provider: 'Vercel',
      url: 'https://literate-guacamole-rho.vercel.app/',
      label: 'Open Live Site',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Delivering a tactile, editorial luxury shopping experience with dual-piece sizing and multi-page navigation using lightweight zero-framework frontend code.',
      solution:
        'Engineered a multi-page static site featuring interactive shop filters, product detail views with Materials/Care/Shipping tabs, localStorage cart persistence, and a custom measurement form.',
      keyHighlights: [
        '8-piece crochet swimwear & resortwear catalog across 7 interactive category filter tabs',
        'Independent top and bottom sizing selector paired with a bespoke fitting inquiry form',
        'Build-time Node.js Sharp image optimization script deployed via Vercel',
      ],
    },
    showcase: {
      projectNumber: '03',
      subtitle: 'Editorial Resort — Handcrafted Crochet Swimwear Web Storefront',
      shortDescription:
        'A live web development project deployed on Vercel demonstrating editorial visual storytelling, dual-piece swimwear sizing, and stateful vanilla JavaScript shopping flows.',
      overviewHeading: 'Lightweight Editorial Commerce Engineering',
      overviewParagraphs: [
        'Literate Guacamole is the repository and Vercel deployment powering Editorial Resort, a multi-page static storefront concept for handmade crochet swimwear and resortwear.',
        'Rather than wrapping a simple catalog in a heavy single-page bundle, the site combines semantic HTML pages (/shop, /collections, /bespoke, /process, /about, /product) with vanilla JavaScript state for wishlist tracking, category filtering, and a persistent slide-out shopping bag.',
      ],
      contextHeading: 'Design & Functional Scope',
      contextLead:
        'Built to pair editorial presentation with practical sizing and fitting UX.',
      contextParagraphs: [
        'Two-piece swimwear frequently causes sizing friction when tops and bottoms are locked to one size. The storefront addresses this with independent top and bottom sizing controls alongside a dedicated /bespoke page collecting exact bust, underbust, waist, and hip measurements.',
        'Product detail pages surface tabbed specs covering Overview, Materials, Care, Shipping, and Returns, backed by a build-time image optimization step using Sharp.',
      ],
      approachHeading: 'Frontend Craft & Implementation',
      approachIntro:
        'Focus on tactile typography, multi-page clarity, and dependency-light browser interactions.',
      approachPillars: [
        {
          index: '01',
          title: 'Zero-Framework Storefront',
          body: 'Implemented catalog filtering across 7 tabs, wishlist counters, and localStorage shopping bag persistence in modular vanilla JavaScript.',
        },
        {
          index: '02',
          title: 'Dual Sizing & Bespoke Fit',
          body: 'Supports separate top/bottom size choices on sets plus a custom atelier measurement intake form on /bespoke.',
        },
        {
          index: '03',
          title: 'Build-Time Asset Pipeline',
          body: 'Includes a Node.js Sharp script optimizing lookbook and product visuals ahead of static Vercel deployment.',
        },
      ],
      additionalHeading: 'Development Notes',
      additionalQuote:
        '“Clean HTML, purposeful CSS, and focused JavaScript still carry an entire storefront smoothly.”',
      additionalNotes: [
        'All core pages (/shop, /collections, /bespoke, /process, /about, /product) are live on Vercel with zero failed asset requests.',
        'Designed as an editorial storefront build; contact links such as the floating WhatsApp demo button remain placeholder-configured.',
      ],
      externalLink: {
        url: 'https://literate-guacamole-rho.vercel.app/',
        label: 'Visit Literate Guacamole',
      },
    },
    isVisible: true,
  },
  {
    id: 'mbwriterzzz',
    index: '04',
    name: 'MBWriterzzz',
    tagline: 'Pop-Culture, Film Review & Entertainment Editorial Publication',
    description:
      'A live WordPress editorial website (MB Writers) publishing long-form film reviews, box office breakdowns, and pop-culture fan theories with category navigation, search, archives, and dark-mode reading.',
    shortDescription:
      'Live WordPress publication covering film reviews, box office notes, and fan theories.',
    problemOrOpportunity:
      'Building a consistent independent digital publication requires organizing long-form entertainment analysis into scannable articles with clear navigation, archives, and reader utilities.',
    contribution:
      'Configured and published the live WordPress publication on Hostinger, structured content verticals (Film Reviews, Hollywood), and integrated long-form article layouts with TOCs and FAQs.',
    category: 'Software & Web Development',
    status: 'Live',
    image: '/images/projects/mbwriterzzz.svg',
    imageAlt:
      'MBWriterzzz (MB Writers) live WordPress publication preview showing Top Stories ticker, film reviews, and reader features',
    accentColor: '#F43F5E',
    isFeatured: true,
    featuredOrder: 4,
    layoutVariant: 'spread-2',
    tags: [
      'Digital Publishing',
      'WordPress',
      'Content Platform',
      'Editorial SEO',
    ],
    technologies: ['WordPress', 'Bloghash Theme', 'Editorial SEO', 'HTML / CSS'],
    liveDeployment: {
      provider: 'WordPress',
      url: 'https://mbwriterzzz.com/',
      label: 'Visit MBWriterzzz',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Operating an independent entertainment publication with readable long-form formatting, fast topic discovery, and consistent publishing cadence.',
      solution:
        'Launched MB Writers on WordPress using the Bloghash theme, pairing a live Top Stories ticker, search, monthly archives, dark-mode toggle, and article-level Tables of Contents and FAQs.',
      keyHighlights: [
        'Live publication hosted at mbwriterzzz.com with active Film Reviews and Hollywood verticals',
        'Article pages feature structured headings, Tables of Contents, and FAQ sections',
        'Serves as the real-world publishing testbed informing my editorial workflow automation',
      ],
    },
    showcase: {
      projectNumber: '04',
      subtitle: 'MB Writers — Smart Content for Curious Minds',
      shortDescription:
        'A live pop-culture, cinema, and entertainment publication hosted on WordPress, built for readers exploring film reviews, box office commentary, and franchise theories.',
      overviewHeading: 'An Active Digital Content Platform',
      overviewParagraphs: [
        'MBWriterzzz (branded on-site as MB Writers) is a live WordPress publication dedicated to cinema commentary, film reviews, and pop-culture theories across major releases, MCU storylines, and streaming series.',
        'Rather than being a static mockup or software demo, mbwriterzzz.com is a real online publication featuring searchable archives, a Top Stories header ticker, category feeds, dark-mode toggle support, and long-form articles structured with Tables of Contents and FAQs.',
      ],
      contextHeading: 'Publication Structure & Role in My Ecosystem',
      contextLead:
        'Running a live content site firsthand revealed the real bottlenecks behind SEO structure and editorial consistency.',
      contextParagraphs: [
        'Operating MBWriterzzz surfaced practical questions around keyword organization, article readability, schema markup, and repetitive formatting work—lessons that directly motivated building my multi-agent editorial pipeline experiments.',
        'At the same time, MBWriterzzz itself remains a content-focused WordPress publication, distinct from the developer tooling behind the scenes.',
      ],
      approachHeading: 'Site Experience & Editorial Format',
      approachIntro:
        'Configured for reader clarity across desktop and mobile devices.',
      approachPillars: [
        {
          index: '01',
          title: 'Scannable Long-Form Articles',
          body: 'Posts incorporate clear section breaks, Tables of Contents, and FAQ blocks to help readers jump straight to specific plot breakdowns or verdicts.',
        },
        {
          index: '02',
          title: 'Discovery & Archives',
          body: 'Includes a rotating Top Stories bar, category tags, sidebar search, recent posts widget, monthly archives, and dark-mode reading toggle.',
        },
        {
          index: '03',
          title: 'Live Editorial Iteration',
          body: 'Currently refining featured image coverage and About page copy while publishing ongoing film and entertainment commentary.',
        },
      ],
      galleryHeading: 'Publication Snapshot',
      galleryItems: [
        {
          label: 'Publication Architecture',
          caption:
            'Overview of MB Writers live WordPress structure, coverage verticals, and reader utilities.',
          aspect: 'wide',
          src: '/images/projects/mbwriterzzz.svg',
        },
      ],
      additionalHeading: 'Honest Platform Status',
      additionalQuote:
        '“Running a live site teaches you where editorial workflows actually break down.”',
      additionalNotes: [
        'mbwriterzzz.com is live and serving published articles across Film Reviews and Hollywood categories.',
        'Ongoing site polish includes replacing generic WordPress template copy on secondary static pages and ensuring every featured carousel entry displays a cover image.',
      ],
      externalLink: {
        url: 'https://mbwriterzzz.com/',
        label: 'Visit mbwriterzzz.com',
      },
    },
    isVisible: true,
  },
  {
    id: 'clothzie',
    index: '05',
    name: 'Clothzie',
    tagline: 'Streetwear Clothing Brand & Digital Commerce Venture',
    description:
      'My streetwear clothing brand and e-commerce venture at clothziestore.com—focused on brand development, apparel positioning, INR digital commerce infrastructure, and upcoming product storefront launch.',
    shortDescription:
      'Streetwear apparel brand and WooCommerce storefront currently in pre-launch setup.',
    problemOrOpportunity:
      'Building a recognizable direct-to-consumer streetwear brand requires aligning distinct brand positioning, clean product presentation, and dependable checkout infrastructure before opening catalog drops.',
    contribution:
      'Leading brand concept development, domain and WooCommerce store provisioning on Hostinger, INR currency setup, and digital commerce direction.',
    category: 'Business & Digital Commerce',
    status: 'In Development',
    image: '/images/projects/clothzie-brand.svg',
    imageAlt:
      'Clothzie streetwear brand identity and digital commerce staging card for clothziestore.com',
    accentColor: '#A66BFF',
    isFeatured: false,
    tags: [
      'Clothing Brand',
      'Streetwear',
      'Digital Commerce',
      'Brand Development',
    ],
    technologies: [
      'WordPress',
      'WooCommerce',
      'Brand Architecture',
      'Digital Commerce',
    ],
    liveDeployment: {
      provider: 'Hostinger',
      url: 'https://clothziestore.com/',
      label: 'Visit Clothzie Storefront',
      isVerified: true,
    },
    caseStudy: {
      challenge:
        'Establishing a cohesive streetwear identity and a reliable Indian-market (INR) storefront foundation prior to publishing initial apparel collections.',
      solution:
        'Provisioned clothziestore.com on Hostinger with WordPress/WooCommerce, INR cart currency, payment gateway scaffolding, and brand messaging while preparing the first product catalog.',
      keyHighlights: [
        'Live domain and e-commerce base configured for INR checkout and storefront branding',
        'Positioned as a commercial streetwear venture rather than a custom software build',
        'Currently in pre-launch staging ahead of catalog population and final route setup',
      ],
    },
    showcase: {
      projectNumber: '05',
      subtitle: 'Streetwear Brand Building & Digital Commerce Exploration',
      shortDescription:
        'Clothzie is my independent clothing and e-commerce venture exploring apparel branding, storefront architecture, and online retail execution at clothziestore.com.',
      overviewHeading: 'Building an Apparel Brand From the Ground Up',
      overviewParagraphs: [
        'Clothzie represents my direct foray into apparel entrepreneurship and digital commerce—combining streetwear brand development with setting up an owned direct-to-consumer online storefront.',
        'Rather than treating e-commerce purely as code, the project centers on brand positioning, customer trust, visual product presentation, pricing structure in INR, and preparing a smooth storefront experience.',
      ],
      contextHeading: 'Current Storefront Stage (Verified)',
      contextLead:
        'Honest status: the domain and WooCommerce foundation are live while the product catalog is in staging.',
      contextParagraphs: [
        'At clothziestore.com, the core WordPress and WooCommerce storefront foundation, INR cart header, announcement bar, and checkout badge layout are provisioned, with the cart route displaying a pre-launch notice ("Our store is in the works and will be launching soon!").',
        'Remaining launch tasks include uploading finished product lines, photography, sizing specs, and completing subpages such as About and Contact before opening public orders.',
      ],
      approachHeading: 'Commercial & Brand Focus',
      approachIntro:
        'Focused on practical e-commerce fundamentals before scaling traffic.',
      approachPillars: [
        {
          index: '01',
          title: 'Brand Identity & Positioning',
          body: 'Shaping Clothzie around contemporary streetwear aesthetics and straightforward direct-to-consumer storytelling.',
        },
        {
          index: '02',
          title: 'Owned Storefront Base',
          body: 'Configured WooCommerce on Hostinger with INR currency support and standard payment-ready checkout structure.',
        },
        {
          index: '03',
          title: 'Catalog & Launch Readiness',
          body: 'Iterating on initial apparel selection, product presentation copy, and broken-link cleanup ahead of full store opening.',
        },
      ],
      galleryHeading: 'Brand & Storefront Summary',
      galleryItems: [
        {
          label: 'Brand Direction',
          caption:
            'Clothzie streetwear positioning, WooCommerce foundation, and pre-launch staging summary.',
          aspect: 'wide',
          src: '/images/projects/clothzie-brand.svg',
        },
      ],
      additionalHeading: 'Next Launch Milestones',
      additionalQuote:
        '“A real clothing venture starts with coherent brand identity and honest merchandising before marketing.”',
      additionalNotes: [
        'Current public URL (clothziestore.com) serves the pre-launch storefront shell while inventory and lookbook assets are prepared.',
        'Next priorities: finalize initial streetwear SKU catalog, build out About & Contact pages, and remove starter template links.',
      ],
      externalLink: {
        url: 'https://clothziestore.com/',
        label: 'Visit clothziestore.com',
      },
    },
    isVisible: true,
  },
  {
    id: 'vitalis',
    index: '06',
    name: 'VITALIS',
    tagline: '3D Anatomical Explorer & Spaceflight Telemetry Interface Prototype',
    description:
      'A local interactive prototype integrating BodyParts3D anatomical WebGL meshes with 14 physiological telemetry views, explicit data provenance indicators, and a workstation compatibility gate.',
    shortDescription:
      'Interactive 3D anatomy & spaceflight biometric telemetry prototype (local build).',
    problemOrOpportunity:
      'Long-duration spaceflight and remote monitoring environments require calm, legible telemetry interfaces that pair anatomical context with unambiguous data provenance.',
    contribution:
      'Built the React 19 / Three.js workstation prototype with 14 telemetry module views, BodyParts3D mesh isolation, device compatibility checks, and mechanical Web Audio cues.',
    category: 'Experiments & Concepts',
    status: 'Prototype',
    image: '/images/projects/vitalis-workstation.png',
    imageAlt:
      'VITALIS spaceflight health monitoring workstation concept illustration',
    accentColor: '#00F0FF',
    isFeatured: false,
    tags: [
      '3D Visualization',
      'Telemetry UI',
      'Space Health Concept',
      'Data Provenance',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Three.js / WebGL',
      'BodyParts3D',
      'Tailwind CSS',
    ],
    repoUrl: 'https://github.com/Itisnotme9108/VITALIS-Frontend',
    caseStudy: {
      challenge:
        'Presenting multi-system physiological charts alongside 3D anatomical structures without cluttering the operator or obscuring whether readings are live or simulated.',
      solution:
        'Created a sharp-corner workstation UI integrating BodyParts3D 4.0 geometry (2,234 meshes across 15 biological systems), 14 telemetry views, explicit [LIVE]/[SIMULATED]/[SAMPLE] badges, and a viewport compatibility gate.',
      keyHighlights: [
        'Integrates Three.js WebGL anatomical selection, structure isolation, and exploded inventory layout',
        'Strictly labels simulated physiological streams and research baselines for safety transparency',
        'Software visualization prototype only—not validated or intended for clinical or flight use',
      ],
    },
    showcase: {
      projectNumber: '06',
      subtitle: 'Vital Intelligence & Tracking for Health Systems (Prototype)',
      shortDescription:
        'An engineering and UI visualization prototype exploring 3D anatomical inspection and multi-system physiological telemetry in aerospace-inspired interfaces.',
      overviewHeading: 'Engineering Visualization, Not Clinical Software',
      overviewParagraphs: [
        'VITALIS is a local React 19, TypeScript, and Three.js prototype inspired by spaceflight physiology and biomedical telemetry consoles. It embeds the BodyParts3D 4.0 adult reference anatomy dataset alongside 14 operational interface modules covering vitals, ECG, respiratory waveforms, environmental conditions, and mission timelines.',
        'Every measurement panel carries explicit provenance tags ([LIVE], [SIMULATED], [SAMPLE], [UNAVAILABLE]) so simulated models are never mistaken for physical sensor output.',
      ],
      contextHeading: 'Honest Scope & Capabilities',
      contextLead:
        'A serious frontend & 3D WebGL engineering study kept clearly distinct from certified medical hardware.',
      contextParagraphs: [
        'In code, VITALIS implements WebGL mesh picking, GPU-assisted exploded layout packing, a workstation compatibility gate (requiring >=1024x640 display workspace before loading 3D bundles), and automated validation scripts verifying mesh integrity and compatibility heuristics.',
        'No physical aerospace deployment, clinical study, or medical certification has been conducted; it remains an independent research and UI engineering prototype.',
      ],
      approachHeading: 'Prototype Pillars',
      approachIntro:
        'Built around workstation legibility, explicit data provenance, and 3D anatomical context.',
      approachPillars: [
        {
          index: '01',
          title: '3D Reference Anatomy',
          body: 'Loads BodyParts3D binary chunks into Three.js with structure isolation, 15 biological system filters, and exploded spatial layout.',
        },
        {
          index: '02',
          title: '14 Telemetry Modules',
          body: 'Interfaces spanning Vital Signs, Cardiovascular ECG, Respiratory, Neurological, Musculoskeletal, Environment, and Mission Monitoring.',
        },
        {
          index: '03',
          title: 'Compatibility & Safety Gates',
          body: 'Pre-flight viewport evaluation skips heavy 3D bundle downloads on constrained mobile screens, paired with explicit simulation provenance tags.',
        },
      ],
      galleryHeading: 'VITALIS Visual Studies',
      galleryItems: [
        {
          label: 'Workstation Concept',
          caption: 'Mission workstation environment framing the VITALIS interface study.',
          aspect: 'wide',
          src: '/images/projects/vitalis-workstation.png',
        },
        {
          label: 'Telemetry Dashboard UI',
          caption:
            'Astronaut health monitor concept layout displaying vitals, trends, and habitat environment indicators.',
          aspect: 'square',
          src: '/images/projects/vitalis-health-monitor.png',
        },
        {
          label: 'Project VITALIS Emblem',
          caption: 'Mission emblem design created for the VITALIS exploration.',
          aspect: 'wide',
          src: '/images/projects/vitalis-emblem.png',
        },
      ],
      additionalHeading: 'Verification & Safety Notice',
      additionalQuote:
        '“Complex monitoring interfaces earn trust when simulated data is clearly labeled as simulated.”',
      additionalNotes: [
        'VITALIS is an independent software engineering and interface visualization prototype stored locally—there is no public live deployment.',
        'Dataset attribution: anatomical geometry derived from BodyParts3D 4.0 (DBCLS, CC BY 4.0).',
      ],
      externalLink: null,
      statusNote: 'Local Engineering Prototype — Not Deployed Publicly',
    },
    isVisible: true,
  },
  {
    id: 'swaflibs',
    index: '07',
    name: 'SWAFlibs',
    tagline: 'Procedural Canvas Animation & Kinematics Study',
    description:
      'An exploratory creative-technology initiative investigating how lightweight trigonometric inverse kinematics and HTML5 Canvas 2D can drive responsive, cursor-aware character motion without heavy video files.',
    shortDescription:
      'Procedural HTML5 Canvas kinematics & interactive character animation prototype.',
    problemOrOpportunity:
      'Pre-rendered video loops and sprite sheets inflate page weight and cannot adapt naturally to live cursor movement across the viewport.',
    contribution:
      'Prototyped follow-the-leader inverse-kinematics chains and procedural canvas motion studies exploring math-driven character responsiveness.',
    category: 'Software & Web Development',
    status: 'Prototype',
    image: '/images/projects/swaf-character.svg',
    imageAlt:
      'SWAFlibs wireframe vector character illustration representing procedural canvas kinematics',
    accentColor: '#347DFF',
    isFeatured: false,
    tags: [
      'Creative Technology',
      'HTML5 Canvas',
      'Procedural Motion',
      'Kinematics',
    ],
    technologies: [
      'HTML5 Canvas 2D',
      'JavaScript',
      'Trigonometric Kinematics',
      'Vector Geometry',
    ],
    repoUrl: 'https://github.com/knotiqueoffic-max/SWAFlibs-Character-design',
    caseStudy: {
      challenge:
        'Creating organic, responsive character motion directly in the browser with minimal asset weight.',
      solution:
        'Experimented with follow-the-leader distance constraints, angular interpolation, and damped inertia on HTML5 Canvas 2D.',
      keyHighlights: [
        'Math-driven segment chains responding smoothly to mouse and touch coordinates',
        'Zero video or sprite-sheet dependencies in browser canvas prototypes',
        'Early-stage creative coding initiative (no published npm package yet)',
      ],
    },
    showcase: {
      projectNumber: '07',
      subtitle: 'Procedural Web Animation & Inverse Kinematics Study',
      shortDescription:
        'An early-stage creative development prototype exploring browser-native procedural character motion driven by trigonometry and Canvas 2D.',
      overviewHeading: 'Motion Computed at Runtime',
      overviewParagraphs: [
        'SWAFlibs started as an exploration into procedural web animation: instead of shipping heavy MP4 loops or static sprite sheets, how expressive can a character feel when every segment is computed live from cursor vectors and joint constraints?',
        'Through HTML5 Canvas 2D prototypes—such as cursor-following articulated wireframe spines—I explored inertia, segment spacing constraints, and trail rendering in pure browser JavaScript.',
      ],
      contextHeading: 'Prototype Stage & Honest Scope',
      contextLead:
        'Working canvas experiments exist locally; a packaged multi-character library remains exploratory.',
      contextParagraphs: [
        'While the portfolio initially positioned SWAFlibs like a finished open-source framework, its current reality is a set of focused procedural animation experiments and API concepts.',
        'Documenting it accurately as a prototype reflects where the work actually stands while keeping the underlying creative-coding direction intact.',
      ],
      approachHeading: 'Technical Exploration',
      approachIntro:
        'Testing how simple mathematical constraints produce natural organic motion.',
      approachPillars: [
        {
          index: '01',
          title: 'Inverse Kinematics Chains',
          body: 'Each spine or limb segment tracks its predecessor using atan2 angles and fixed spacing thresholds.',
        },
        {
          index: '02',
          title: 'Pointer Inertia',
          body: 'Smooth easing keeps the focal head trailing cursor and touch inputs gracefully rather than snapping rigidly.',
        },
        {
          index: '03',
          title: 'Zero Heavy Media',
          body: 'All geometry renders dynamically via Canvas 2D strokes without external video or large raster bundles.',
        },
      ],
      galleryHeading: 'Visual Concept',
      galleryItems: [
        {
          label: 'Character Vector Study',
          caption: 'Vector character wireframe illustrating the SWAFlibs creative direction.',
          aspect: 'wide',
          src: '/images/projects/swaf-character.svg',
        },
      ],
      additionalHeading: 'Future Direction',
      additionalQuote:
        '“A handful of trigonometric constraints can bring static web geometry to life.”',
      additionalNotes: [
        'No public package or live demo URL is published yet; canvas studies remain local prototypes.',
        'Future plans include extracting reusable TypeScript spring/chain helpers with prefers-reduced-motion guards.',
      ],
      externalLink: null,
      statusNote: 'Creative Coding Prototype — No Public Release Yet',
    },
    isVisible: true,
  },
  {
    id: 'venture-agent-matrix',
    index: '08',
    name: 'Venture Agent Matrix',
    tagline: 'Multi-Agent Opportunity & Lead Discovery Experiments',
    description:
      'An exploratory multi-agent discovery system combining specialized Python/Gemini roles to analyze capabilities, query public sources, calibrate relevance scores, and assemble structured opportunity briefs.',
    shortDescription:
      'Multi-agent CLI prototype for structured opportunity discovery and scoring.',
    problemOrOpportunity:
      'Evaluating where builder skills intersect with real market needs often turns into hours of unstructured manual searching across disconnected listings.',
    contribution:
      'Implemented modular discovery and scoring pipelines separating profile analysis, query planning, anti-fabrication validation, and Markdown/CSV reporting.',
    category: 'AI & Intelligent Systems',
    status: 'Prototype',
    image: '/images/projects/market-agent.svg',
    imageAlt:
      'Venture Agent Matrix multi-node network diagram illustrating market signal synthesis',
    accentColor: '#A66BFF',
    isFeatured: false,
    tags: [
      'AI Workflows',
      'Opportunity Discovery',
      'Scoring Rubrics',
      'Validation',
    ],
    technologies: [
      'Python',
      'Google Gemini SDK',
      'Pydantic / SQLite',
      'CLI Pipeline',
    ],
    caseStudy: {
      challenge:
        'Avoiding LLM hallucinations and inflated relevance claims when scanning public opportunity listings and project portfolios.',
      solution:
        'Separated discovery into distinct stages with deterministic scoring calibration, canonical deduplication, and strict source attribution rules.',
      keyHighlights: [
        'Modular agent separation across analysis, query planning, matching, and reporting',
        'Anti-fabrication validation preventing unverified metrics or invented URLs',
        'Terminal-driven prototype outputting CSV, JSON, and Markdown opportunity reports',
      ],
    },
    showcase: {
      projectNumber: '08',
      subtitle: 'Structured Opportunity Discovery & Signal Calibration',
      shortDescription:
        'A multi-agent CLI research prototype built to structure public market discovery, score capability fit transparently, and export verifiable opportunity briefs.',
      overviewHeading: 'Grounded Opportunity Discovery',
      overviewParagraphs: [
        'Venture Agent Matrix reflects hands-on experimentation with terminal-based multi-agent pipelines for problem and opportunity scouting.',
        'Instead of relying on free-form LLM brainstorming, the prototype splits discovery into dedicated modules for capability parsing, non-PII search query planning, contextual scoring calibration, deduplication, and SQLite-cached reporting.',
      ],
      contextHeading: 'Removing Hype From Market Research',
      contextLead:
        'AI discovery tools only stay useful when every claim links back to an inspectable source.',
      contextParagraphs: [
        'Early tests showed how easily unconstrained prompts exaggerate market fit. Adding explicit scoring rubrics, URL normalization, and source-attribution checks helps keep outputs grounded.',
        'This remains an internal CLI research prototype with no public web deployment.',
      ],
      approachHeading: 'Modular Pipeline Design',
      approachIntro:
        'Separating search, scoring, and validation into transparent deterministic steps.',
      approachPillars: [
        {
          index: '01',
          title: 'Capability & Need Matching',
          body: 'Structures real project history and matches against public problem signals using a calibrated 0-100 rubric.',
        },
        {
          index: '02',
          title: 'Source Attribution Guardrails',
          body: 'Flags unverified claims and preserves direct source links across exported Markdown and CSV tables.',
        },
        {
          index: '03',
          title: 'Incremental Caching',
          body: 'Persists parsed URLs, discovery runs, and outputs in local SQLite to avoid redundant API calls.',
        },
      ],
      galleryHeading: 'System Schematic',
      galleryItems: [
        {
          label: 'Multi-Agent Signal Radar',
          caption: 'Conceptual network representing separated discovery, matching, and critique roles.',
          aspect: 'wide',
          src: '/images/projects/market-agent.svg',
        },
      ],
      additionalHeading: 'Status Clarification',
      additionalQuote:
        '“Useful market intelligence comes from structured evidence, not optimistic summaries.”',
      additionalNotes: [
        'Operated locally as an experimental Python CLI pipeline for researching structured capability-to-need scoring.',
      ],
      externalLink: null,
      statusNote: 'Internal CLI Prototype — No Public Web Deployment',
    },
    isVisible: true,
  },
  {
    id: 'circular-commerce-model',
    index: '09',
    name: 'Circular Commerce Model',
    tagline: 'Sustainable Unit Economics & Made-to-Order Concept',
    description:
      'A conceptual business-modeling framework examining how made-to-order pacing, durable packaging, and repairability interact with inventory risk and margins in small consumer brands.',
    shortDescription:
      'Conceptual business framework connecting circular craft operations with unit economics.',
    problemOrOpportunity:
      'Young consumer brands often treat sustainability as an external marketing cost rather than examining how deadstock reduction and repair loops affect working capital.',
    contribution:
      'Structured cost-component mapping and scenario hypotheses informed by hands-on handmade commerce planning.',
    category: 'Experiments & Concepts',
    status: 'Concept',
    image: '/images/projects/circular-model.svg',
    imageAlt:
      'Circular Commerce Model diagram depicting closed-loop return and lifecycle margin concepts',
    accentColor: '#10B981',
    isFeatured: false,
    tags: [
      'Circular Economy',
      'Unit Economics',
      'Made-to-Order',
      'Venture Strategy',
    ],
    technologies: [
      'Unit Economics Framing',
      'Lifecycle Mapping',
      'Made-to-Order Modeling',
    ],
    caseStudy: {
      challenge:
        'Small brands frequently tie up limited cash in speculative stock while struggling to communicate the value of longer lead times.',
      solution:
        'Outlined a conceptual model linking zero-overstock production batches, transparent care guidance, and repairable product design directly to lower waste.',
      keyHighlights: [
        'Conceptual strategy exploration—not a commercial software product or audited study',
        'Informed operational thinking behind Knotique Business Manager BOM tracking',
      ],
    },
    showcase: {
      projectNumber: '09',
      subtitle: 'Unit Economics Through a Made-to-Order Lens',
      shortDescription:
        'An early-stage business concept exploring how small consumer brands can reduce deadstock waste while keeping production margins viable.',
      overviewHeading: 'Why Made-to-Order Matters for Small Brands',
      overviewParagraphs: [
        'Circular Commerce Model is a conceptual strategy exploration developed alongside my work in handmade crochet commerce and apparel storefronts.',
        'Rather than claiming validated enterprise ROI, it serves as a working thought framework for weighing material waste, lead-time expectations, packaging reuse, and repair loops against small-brand cash flow.',
      ],
      contextHeading: 'From Concept to Practice',
      contextLead:
        'Testing small-batch sustainability hypotheses without overstating unmeasured gains.',
      contextParagraphs: [
        'Working with made-to-order goods showed that holding less finished inventory reduces deadstock exposure, while structured bill-of-materials tracking prevents raw material drift.',
        'Formal multi-brand empirical testing has not been conducted; the framework remains an ongoing business concept.',
      ],
      approachHeading: 'Key Conceptual Dimensions',
      approachIntro:
        'Three practical lenses used when evaluating new product ventures.',
      approachPillars: [
        {
          index: '01',
          title: 'Zero-Deadstock Pacing',
          body: 'Comparing made-to-order batch windows against pre-manufactured inventory lockup.',
        },
        {
          index: '02',
          title: 'Clear Care & Longevity',
          body: 'Pairing physical goods with accessible care instructions so products last longer in everyday use.',
        },
        {
          index: '03',
          title: 'BOM Visibility',
          body: 'Tracking yarn, fabric, and packaging inputs directly per unit before setting retail margins.',
        },
      ],
      galleryHeading: 'Conceptual Diagram',
      galleryItems: [
        {
          label: 'Closed-Loop Framing',
          caption: 'Schematic illustrating circular care and lifecycle margin alignment.',
          aspect: 'wide',
          src: '/images/projects/circular-model.svg',
        },
      ],
      additionalHeading: 'Honest Concept Boundaries',
      additionalQuote:
        '“Sustainability holds up when it also makes small-batch operations calmer and less wasteful.”',
      additionalNotes: [
        'Presented strictly as a conceptual business model and ongoing notebook exploration—no public tool or live deployment exists.',
      ],
      externalLink: null,
      statusNote: 'Conceptual Framework — Research & Strategy Exploration',
    },
    isVisible: true,
  },
  {
    id: 'bio-algorithmic-optimizer',
    index: '10',
    name: 'Bio-Algorithmic Optimizer',
    tagline: 'Nature-Inspired Routing & Systems Exploration',
    description:
      'An interdisciplinary conceptual study examining how decentralized biological transport patterns—such as Physarum polycephalum nutrient networks—inspire resilient routing heuristics in digital systems.',
    shortDescription:
      'Conceptual study bridging biological adaptive networks and routing logic.',
    problemOrOpportunity:
      'Rigid centralized routing structures can become brittle when individual nodes drop or local demand shifts unexpectedly.',
    contribution:
      'Synthesized interdisciplinary notes comparing biological path reinforcement with adaptive graph-routing heuristics.',
    category: 'Experiments & Concepts',
    status: 'Concept',
    image: '/images/projects/bio-algo.svg',
    imageAlt:
      'Bio-Algorithmic Optimizer branching network graphic inspired by biological transport pathways',
    accentColor: '#347DFF',
    isFeatured: false,
    tags: [
      'Systems Thinking',
      'Bio-Inspired Design',
      'Adaptive Networks',
      'Interdisciplinary',
    ],
    technologies: [
      'Graph Routing Heuristics',
      'Systems Modeling',
      'Conceptual Study',
    ],
    caseStudy: {
      challenge:
        'Understanding where decentralized local feedback outperforms static hierarchies—and where deterministic guarantees are still required.',
      solution:
        'Documented conceptual analogies between biological nutrient-path pruning and small-network routing heuristics.',
      keyHighlights: [
        'Interdisciplinary science-to-software study reflecting curiosity in biology and physics',
        'Purely conceptual exploration with no production deployment claimed',
      ],
    },
    showcase: {
      projectNumber: '10',
      subtitle: 'Lessons From Biological Transport Networks',
      shortDescription:
        'A conceptual research exploration connecting observations from biological morphogenesis and slime-mold path formation to decentralized routing ideas.',
      overviewHeading: 'Curiosity Across Biology and Computation',
      overviewParagraphs: [
        'Bio-Algorithmic Optimizer captures an ongoing personal curiosity: how biological organisms solve transport and resource-allocation problems without centralized controllers.',
        'By studying descriptions of Physarum polycephalum path formation—reinforcing efficient connections while pruning unused branches—this concept examines what translates cleanly to software graphs and where human systems need strict predictability instead.',
      ],
      contextHeading: 'Conceptual Boundaries',
      contextLead:
        'Valuable as a mental model and study subject, kept honest about its exploratory nature.',
      contextParagraphs: [
        'While biological analogies spark fresh ways to think about resilient workflows, regulated supply chains and production software require deterministic rules and auditability.',
        'No production logistics tool or live deployment is claimed under this project.',
      ],
      approachHeading: 'Lines of Inquiry',
      approachIntro:
        'Comparing local feedback rules against static tree routing.',
      approachPillars: [
        {
          index: '01',
          title: 'Path Reinforcement',
          body: 'Studying how positive flow feedback strengthens high-utility edges over repeated cycles.',
        },
        {
          index: '02',
          title: 'Graceful Pruning',
          body: 'Examining how decay parameters remove idle branches to keep network overhead lean.',
        },
        {
          index: '03',
          title: 'Failure Boundaries',
          body: 'Identifying where biological heuristics break down when deterministic guarantees are essential.',
        },
      ],
      galleryHeading: 'Network Illustration',
      galleryItems: [
        {
          label: 'Branching Topology',
          caption: 'Vector study illustrating decentralized biological path reinforcement.',
          aspect: 'wide',
          src: '/images/projects/bio-algo.svg',
        },
      ],
      additionalHeading: 'Notes',
      additionalQuote:
        '“Cross-disciplinary reading widens the set of ideas you bring to software architecture.”',
      additionalNotes: [
        'Maintained as an exploratory systems concept studying how adaptive biological heuristics inform software design.',
      ],
      externalLink: null,
      statusNote: 'Conceptual Exploration — No Live Deployment',
    },
    isVisible: true,
  },
  {
    id: 'local-bulk-email-studio',
    index: '11',
    name: 'Local Bulk Email Marketing Studio',
    tagline: 'FastAPI + SQLite Local SMTP & Optional Mailchimp Studio',
    description:
      'A locally hosted Windows email marketing application built with FastAPI, SQLAlchemy, SQLite, Vanilla JS, Quill.js, and Chart.js supporting local SMTP infrastructure and optional Mailchimp Marketing API integration.',
    shortDescription:
      'Local FastAPI email studio with dual SMTP and optional Mailchimp provider support.',
    problemOrOpportunity:
      'Small operators often want local control over contact lists, email templates, and sending queues without mandatory Docker setups or paid cloud marketing suites.',
    contribution:
      'Published source repository `Itisnotme9108/legendary-meme` implementing FastAPI backend, SQLite persistence, SMTP/Mailchimp adapters, and browser UI.',
    category: 'AI & Intelligent Systems',
    status: 'Prototype',
    image: '/images/projects/market-agent.svg',
    imageAlt:
      'System architecture illustration representing Local Bulk Email Marketing Studio provider routing',
    accentColor: '#38BDF8',
    isFeatured: false,
    tags: ['Email Marketing', 'FastAPI', 'SMTP', 'Local First'],
    technologies: ['Python', 'FastAPI', 'SQLAlchemy / SQLite', 'Vanilla JS', 'Quill.js'],
    repoUrl: 'https://github.com/Itisnotme9108/legendary-meme',
    caseStudy: {
      challenge:
        'Supporting both direct SMTP infrastructure (Hostinger/Gmail/compatible SMTP) and optional Mailchimp API inside one local Windows interface.',
      solution:
        'Built a FastAPI + SQLAlchemy/SQLite studio with 15 documented data tables, background lifespan tasks, and a lightweight Vanilla JS frontend.',
      keyHighlights: [
        'Public repository Itisnotme9108/legendary-meme updated 2026-12-25',
        'No Docker or mandatory cloud service required; Mailchimp API is optional',
        'Serves as a public building block related to Marketing Machine',
      ],
    },
    showcase: {
      projectNumber: '11',
      subtitle: 'Local Windows Bulk Email Studio (Itisnotme9108/legendary-meme)',
      shortDescription:
        'Public Python/FastAPI application unifying local SMTP and optional Mailchimp API workflows inside a local-first Windows interface.',
      overviewHeading: 'Dual-Provider Local Email Tooling',
      overviewParagraphs: [
        'Local Bulk Email Marketing Studio runs locally on 127.0.0.1:8000 using FastAPI, SQLAlchemy, SQLite, Vanilla JS, Quill.js, and Chart.js.',
        'It supports local SMTP servers (such as Hostinger SMTP or Gmail SMTP) alongside optional Mailchimp Marketing API integration.',
      ],
      contextHeading: 'Public Scope & Evidence',
      contextLead:
        'Source code and README are publicly inspectable at github.com/Itisnotme9108/legendary-meme.',
      contextParagraphs: [
        'No external SaaS hosting, user count, or deliverability performance metrics are claimed; the repository is documented as a local Windows prototype.',
      ],
      approachHeading: 'Core Components',
      approachIntro:
        'Documented structure inside the public repository.',
      approachPillars: [
        {
          index: '01',
          title: 'FastAPI Backend',
          body: 'Manages lifespan initialization, database seeding, worker/scheduler loops, and security headers.',
        },
        {
          index: '02',
          title: 'SQLite Persistence',
          body: 'SQLAlchemy engine with WAL mode, foreign keys, and tables for contacts, lists, campaigns, queues, logs, and suppressions.',
        },
        {
          index: '03',
          title: 'Provider Abstraction',
          body: 'Switches cleanly between local SMTP servers and optional Mailchimp Marketing API without requiring cloud services.',
        },
      ],
      additionalHeading: 'Verification Notes',
      additionalQuote:
        '“Local-first tools keep small campaign workflows transparent and independent.”',
      additionalNotes: [
        'No public benchmark or production deliverability metrics are claimed — Evidence pending.',
      ],
      externalLink: {
        url: 'https://github.com/Itisnotme9108/legendary-meme',
        label: 'View Itisnotme9108/legendary-meme on GitHub',
      },
      statusNote: 'Public GitHub Repository — Local Prototype',
    },
    isVisible: true,
  },
];
