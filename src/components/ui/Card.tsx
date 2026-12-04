import React from 'react';

export type CardVariant = 'default' | 'elevated' | 'interactive';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  as?: 'div' | 'article' | 'section';
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-surface border border-line shadow-[var(--shadow-sm)]',
  elevated: 'bg-surface-elevated border border-line-strong shadow-[var(--shadow-md)]',
  interactive:
    'bg-surface border border-line shadow-[var(--shadow-sm)] transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:border-accent-border hover:shadow-[var(--shadow-md)] focus-within:border-accent-border',
};

/**
 * Theme-aware surface container without GPU-heavy backdrop-filter passes.
 */
export const Card: React.FC<CardProps> = ({
  variant = 'default',
  as: Component = 'div',
  className = '',
  children,
  ...props
}) => (
  <Component className={`rounded-2xl ${variantClasses[variant]} ${className}`} {...props}>
    {children}
  </Component>
);
