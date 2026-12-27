export interface TimelineItem {
  stage: string;
  title: string;
  tags: string[];
  description: string;
  status: 'live' | 'development' | 'prototype' | 'concept';
}

export const missionTimelineData: TimelineItem[] = [
  {
    stage: 'LIVE / STAGED',
    title: 'Public web properties',
    tags: ['Knotique', 'Editorial Resort', 'MBWriterzzz'],
    description:
      'Live properties and storefronts, with pre-launch work labelled separately in the project details.',
    status: 'live',
  },
  {
    stage: 'IN DEVELOPMENT',
    title: 'Products and workflows',
    tags: ['YourVideo', 'CLOTHZIE', 'AI content tools'],
    description:
      'Projects with code or a site in progress; no adoption or commercial outcome is implied.',
    status: 'development',
  },
  {
    stage: 'PROTOTYPES',
    title: 'Tools and interface studies',
    tags: ['VITALIS', 'Email Studio', 'SWAFlibs'],
    description:
      'Working software explorations that are not presented as production services.',
    status: 'prototype',
  },
  {
    stage: 'CONCEPTS',
    title: 'Questions under exploration',
    tags: ['Circular commerce', 'Bio-inspired routing'],
    description:
      'Early business and systems ideas without a finished product or validated outcome.',
    status: 'concept',
  },
];
