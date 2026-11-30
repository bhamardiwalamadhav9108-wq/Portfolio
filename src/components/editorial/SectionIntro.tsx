import React from 'react';

interface SectionIntroProps {
  index: string;
  label: string;
  titlePrefix: string;
  titleEmphasis: string;
  titleSuffix?: string;
  subtitle?: string;
  rightMeta?: React.ReactNode;
}

/**
 * Shared editorial section header with index numeral, hairline rule, and serif italic emphasis.
 */
export const SectionIntro: React.FC<SectionIntroProps> = ({
  index,
  label,
  titlePrefix,
  titleEmphasis,
  titleSuffix = '',
  subtitle,
  rightMeta,
}) => {
  return (
    <div className="mb-14 lg:mb-20 text-left">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
        <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#A66BFF] shrink-0">
          {index} / {label}
        </span>
        <div className="editorial-hairline flex-1 min-w-[40px]" />
        {rightMeta && <div className="shrink-0 max-w-full">{rightMeta}</div>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
        <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-5xl xl:text-[52px] font-semibold tracking-[-0.03em] text-[#F5F2FF] leading-[1.1]">
          {titlePrefix}{' '}
          <span className="font-serif italic font-normal text-[#A66BFF]">
            {titleEmphasis}
          </span>
          {titleSuffix ? ` ${titleSuffix}` : ''}
        </h2>

        {subtitle && (
          <p className="lg:col-span-5 text-sm sm:text-base text-[#B8B8C8] leading-relaxed lg:pb-1 max-w-xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
