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
    title: 'Education & Foundations',
    tags: ['Physics', 'Biology', 'Coding'],
    description: 'Interdisciplinary grounding across systems science, computational logic, and biological frameworks.',
    status: 'foundation',
  },
  {
    year: '2024',
    title: 'Building & Experimenting',
    tags: ['Open-source', 'AI Tools', 'Research'],
    description: 'Prototyping generative agents, exploratory developer tools, and early market experimentation.',
    status: 'experiment',
  },
  {
    year: '2025',
    title: 'Products & Ventures',
    tags: ['SWAFlibs', 'Knotique', 'Digital Systems'],
    description: 'Translating concepts into deployed ventures: handcrafted commerce, creative software, and health telemetry.',
    status: 'active',
  },
  {
    year: '2026+',
    title: 'Sustainable Innovation & Growth',
    tags: ['AI-powered Business', 'Sustainable Ventures', 'Technology'],
    description: 'Scaling autonomous business workflows, responsible circular models, and interdisciplinary venture incubation.',
    status: 'vision',
  },
];
