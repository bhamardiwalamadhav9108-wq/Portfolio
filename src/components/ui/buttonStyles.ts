export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-strong text-on-accent hover:bg-accent-strong-hover border border-transparent shadow-[var(--shadow-accent)]',
  secondary:
    'bg-surface text-ink border border-line-strong hover:border-accent-border hover:bg-accent-soft shadow-[var(--shadow-sm)]',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:text-ink hover:bg-surface-subtle',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-6 py-3 text-sm sm:text-base',
};

/**
 * Shared class generator ensuring uniform hover, focus-visible, active, and disabled states.
 */
export function getButtonClasses({
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonStyleOptions): string {
  return [
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium tracking-tight',
    'transition-[background-color,border-color,color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out)]',
    'cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    'active:scale-[0.98]',
    'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
