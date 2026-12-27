export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: Array<{
    name: string;
    filterTech?: string;
    evidenceNote?: string;
  }>;
}

export interface CapabilityPillar {
  index: string;
  title: string;
  description: string;
  tags: string[];
  filterCategory?: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'Experience' | 'Independent Work' | 'Education';
  summary: string;
  highlights: string[];
}

export const professionalPositioning = {
  name: 'Madhav Bhamardiwala',
  descriptor: 'BUSINESS · SOFTWARE · APPLIED AI',
  heroIntro:
    'I work across business development, software, applied AI, and automation.',
  heroDetail:
    'I start with the business problem, then build or test a practical response. This portfolio separates live work, projects in development, prototypes, and early concepts.',
  aboutLead:
    'I am interested in the point where business needs meet technical choices: what people are trying to do, how a process works today, and where software could make it clearer or easier to repeat.',
  aboutDetail:
    'That interest shows up in different forms across this portfolio: operations software, web products, publishing workflows, commerce projects, and small interface experiments. Their stages and limits are stated alongside the work.',
  philosophy:
    'Choose technology when it makes a real task clearer, easier to repeat, or possible at all.',
  contactIntro:
    'I’m open to thoughtful conversations about business development, product ideas, software, automation, and collaboration.',
  footerSummary:
    'Project notes connect business workflows with software, applied AI, digital commerce, and technical experiments. Each entry is marked by its current stage, with source links where available.',
} as const;

export const whatIBuildItems: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Applied AI Workflows',
    description:
      'Prototypes that use language models for editorial checks, structured research, and opportunity discovery, with human review kept in the loop.',
    tags: ['Gemini', 'Multi-Agent', 'Editorial QA'],
    filterCategory: 'Artificial Intelligence',
  },
  {
    index: '02',
    title: 'Business Tools & Automation',
    description:
      'Tools for recurring work such as order imports, production records, costing, and content preparation. Each project states whether it is live or still a prototype.',
    tags: ['CSV Imports', 'Workflow Tools', 'Local Apps'],
    filterCategory: 'Business Applications',
  },
  {
    index: '03',
    title: 'Web Applications & Digital Products',
    description:
      'Web interfaces and applications across React, TypeScript, FastAPI, Node.js, and browser-native JavaScript.',
    tags: ['React', 'TypeScript', 'Vite'],
    filterCategory: 'Web Development',
  },
  {
    index: '04',
    title: 'Commerce & Operations',
    description:
      'Operations software and early-stage storefront work, including product costing, marketplace orders, and digital retail setup.',
    tags: ['WooCommerce', 'SQLite', 'Product Costing'],
    filterCategory: 'E-commerce',
  },
  {
    index: '05',
    title: 'Publishing & Content Systems',
    description:
      'Editorial websites and tools for research, readable structure, metadata, and preparing content for a CMS.',
    tags: ['WordPress', 'SEO Structure', 'CMS Workflows'],
    filterCategory: 'Web Development',
  },
  {
    index: '06',
    title: 'Technical Experiments',
    description:
      'Small studies in 3D anatomy interfaces, Canvas graphics, and systems ideas. These are learning projects, not scientific or clinical work.',
    tags: ['Three.js', 'Canvas 2D', 'Explorations'],
    filterCategory: 'Experimental Projects',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    summary: 'Used in the portfolio and linked web projects shown here.',
    items: [
      { name: 'HTML5', filterTech: 'HTML5' },
      { name: 'CSS3', filterTech: 'CSS3' },
      { name: 'JavaScript', filterTech: 'JavaScript' },
      { name: 'TypeScript', filterTech: 'TypeScript' },
      { name: 'React', filterTech: 'React' },
      { name: 'Vite', filterTech: 'Vite' },
      { name: 'Tailwind CSS', filterTech: 'Tailwind CSS' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    summary: 'Explored in local AI workflows and software prototypes.',
    items: [
      { name: 'Google Gemini', filterTech: 'Gemini' },
      { name: 'Multi-Agent Workflow Design', filterTech: 'Multi-Agent' },
    ],
  },
  {
    id: 'web-cms',
    title: 'Web, Backend & CMS',
    summary: 'Technologies represented in public repositories and live properties.',
    items: [
      { name: 'WordPress', filterTech: 'WordPress' },
      { name: 'WooCommerce', filterTech: 'WooCommerce' },
      { name: 'Blogger', evidenceNote: 'Export format / resume' },
      { name: 'Node.js / Express', filterTech: 'Express' },
      { name: 'Python / FastAPI', filterTech: 'FastAPI' },
      { name: 'SQLite', filterTech: 'SQLite' },
    ],
  },
  {
    id: 'seo-content',
    title: 'SEO & Content',
    summary: 'Practiced through editorial publishing and content-tool experiments.',
    items: [
      { name: 'Blog Research & Writing' },
      { name: 'Keyword-Aware Structure' },
      { name: 'On-Page SEO', filterTech: 'SEO' },
      { name: 'Metadata & Open Graph' },
      { name: 'Schema Markup (JSON-LD)' },
    ],
  },
  {
    id: 'dev-deploy',
    title: 'Development & Deployment',
    summary: 'Platforms and tools named in the linked project deployments.',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Hostinger', filterTech: 'Hostinger' },
      { name: 'Netlify', filterTech: 'Netlify' },
      { name: 'Vercel', filterTech: 'Vercel' },
    ],
  },
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'exp-independent',
    period: 'Ongoing',
    role: 'Independent product and software projects',
    organization: 'Selected work in this portfolio',
    type: 'Independent Work',
    summary:
      'A mix of public repositories, live web properties, local prototypes, and concepts across business software, publishing, commerce, and interface design.',
    highlights: [
      'Entries distinguish live properties, work in development, prototypes, and concepts.',
      'Repository and preview links are included where available.',
      'No customer, revenue, adoption, or performance outcomes are claimed without published evidence.',
    ],
  },
];
