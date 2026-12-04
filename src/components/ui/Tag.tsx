import React from 'react';

export type TagTone = 'neutral' | 'accent' | 'success' | 'info' | 'warning';

export interface TagProps {
  children: React.ReactNode;
  tone?: TagTone;
  dot?: boolean;
  pulseDot?: boolean;
  className?: string;
}

const toneClasses: Record<TagTone, string> = {
  neutral: 'text-ink-secondary bg-surface-elevated border-line',
  accent: 'text-accent bg-accent-soft border-accent-border',
  success:
    'text-[var(--color-success)] bg-[var(--color-success-soft)] border-[var(--color-success-border)]',
  info: 'text-[var(--color-info)] bg-[var(--color-info-soft)] border-[var(--color-info-border)]',
  warning:
    'text-[var(--color-warning)] bg-[var(--color-warning-soft)] border-[var(--color-warning-border)]',
};

/**
 * Consistent chip/badge primitive with readable >= 12px mono typography and AA contrast.
 */
export const Tag: React.FC<TagProps> = ({
  children,
  tone = 'neutral',
  dot = false,
  pulseDot = false,
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[12px] leading-none tracking-wide ${toneClasses[tone]} ${className}`}
  >
    {dot && (
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full bg-current shrink-0 ${
          pulseDot ? 'motion-safe:animate-pulse' : ''
        }`}
      />
    )}
    <span>{children}</span>
  </span>
);
