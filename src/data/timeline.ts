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
    title: 'Foundations & Curiosity',
    tags: ['Learning', 'Systems Thinking', 'Exploration'],
    description: 'Developing an interest in how different disciplines work, questioning established ideas, and building the foundations for independent learning and experimentation.',
    status: 'foundation',
  },
  {
    year: '2024',
    title: 'Exploring Technology',
    tags: ['Software', 'Digital Tools', 'AI'],
    description: 'Moving from curiosity towards practical experimentation through software, digital tools, emerging AI capabilities, and independent projects.',
    status: 'experiment',
  },
  {
    year: '2025',
    title: 'Ideas Into Projects',
    tags: ['Product Building', 'Business', 'Development'],
    description: 'Exploring the practical side of building through digital products, business-oriented projects, creative technology, and early-stage software experiments.',
    status: 'active',
  },
  {
    year: '2026+',
    title: 'Building With Intelligence',
    tags: ['AI-Native', 'Sustainable Business', 'Innovation'],
    description: 'Exploring how intelligent systems, thoughtful software development, and business thinking can come together to create useful products and sustainable ventures',
    status: 'vision',
  },
];
