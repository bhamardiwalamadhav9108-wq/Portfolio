export interface TimelineItem {
  year: string;
  title: string;
  tags: string[];
  description: string;
  status: 'foundation' | 'experiment' | 'active' | 'vision';
}

export const missionTimelineData: TimelineItem[] = [
  {
    year: '2023',
    title: 'Foundations & Systems Curiosity',
    tags: ['First Principles', 'Science', 'Logic'],
    description:
      'Building a habit of cross-disciplinary questioning across science, computing fundamentals, and how systems operate in the real world.',
    status: 'foundation',
  },
  {
    year: '2024',
    title: 'Web Software & AI Tooling',
    tags: ['Web Dev', 'Scripting', 'AI Workflows'],
    description:
      'Moving from conceptual study into hands-on frontend engineering, backend logic, and early experiments with language model automation.',
    status: 'experiment',
  },
  {
    year: '2025',
    title: 'Shipping Products & Ventures',
    tags: ['Web Apps', 'E-Commerce', 'Content Tech'],
    description:
      'Turning ideas into live deployments—including operational tools for handmade commerce, digital storefronts, and editorial web properties.',
    status: 'active',
  },
  {
    year: '2026+',
    title: 'AI-Native Independent Building',
    tags: ['Multi-Agent AI', 'Commerce', 'Products'],
    description:
      'Combining AI-native software engineering, multi-agent pipelines, and business thinking to build practical tools and sustainable ventures.',
    status: 'vision',
  },
];
