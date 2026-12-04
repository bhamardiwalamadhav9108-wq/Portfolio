import React from 'react';
import { SectionHeader, type SectionHeaderProps } from '../ui/SectionHeader';

/**
 * Shared editorial section header delegating to the unified SectionHeader primitive.
 */
export const SectionIntro: React.FC<SectionHeaderProps> = (props) => (
  <SectionHeader {...props} />
);
