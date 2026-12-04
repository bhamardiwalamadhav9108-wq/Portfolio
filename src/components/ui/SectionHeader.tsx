import React from 'react';

export interface SectionHeaderProps {
  index: string;
  label: string;
  titlePrefix: string;
  titleEmphasis: string;
  titleSuffix?: string;
  subtitle?: string;
  rightMeta?: React.ReactNode;
}

/**
 * Consistent section header enforcing sequential H2 hierarchy and editorial rhythm.
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  label,
  titlePrefix,
  titleEmphasis,
  titleSuffix = '',
  subtitle,
  rightMeta,
}) => (
  <div className="mb-12 lg:mb-16 text-left">
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
      <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent font-medium shrink-0">
        {index} / {label}
      </span>
      <div className="editorial-hairline flex-1 min-w-[40px]" />
      {rightMeta && <div className="shrink-0 max-w-full">{rightMeta}</div>}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
      <h2 className="lg:col-span-7 text-[length:var(--text-3xl)] font-semibold tracking-[-0.03em] text-ink leading-[1.1]">
        {titlePrefix}{' '}
        <span className="font-serif italic font-normal text-accent">
          {titleEmphasis}
        </span>
        {titleSuffix ? ` ${titleSuffix}` : ''}
      </h2>

      {subtitle && (
        <p className="lg:col-span-5 text-[length:var(--text-sm)] sm:text-[length:var(--text-base)] text-ink-secondary leading-relaxed lg:pb-1 max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);
