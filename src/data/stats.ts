import { projectsData } from './projects';

export interface ImpactStat {
  value: string;
  label: string;
  sublabel: string;
}

const publicRepoCount = projectsData.filter(
  (p) => p.entryKind === 'github-repo' && p.isVisible
).length;

const previewLinkCount = projectsData.filter(
  (p) => p.previewAvailable && Boolean(p.previewUrl) && p.isVisible
).length;

const featuredCount = projectsData.filter(
  (p) => p.isFeatured && p.isVisible
).length;

const inDevelopmentCount = projectsData.filter(
  (p) => p.status === 'In Development' && p.isVisible
).length;

export const impactStatsData: ImpactStat[] = [
  {
    value: String(publicRepoCount),
    label: 'Public repositories',
    sublabel: 'Source linked',
  },
  {
    value: String(previewLinkCount),
    label: 'Live or staged sites',
    sublabel: 'Preview links',
  },
  {
    value: String(inDevelopmentCount),
    label: 'In development',
    sublabel: 'Current project stage',
  },
  {
    value: String(featuredCount),
    label: 'Featured projects',
    sublabel: 'Case studies',
  },
];
