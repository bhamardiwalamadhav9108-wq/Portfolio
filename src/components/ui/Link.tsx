import React from 'react';

export interface TextLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
}

/**
 * Inline editorial link with animated hairline underline and focus-visible ring.
 */
export const TextLink: React.FC<TextLinkProps> = ({
  external = false,
  className = '',
  target,
  rel,
  children,
  ...props
}) => (
  <a
    target={external ? target ?? '_blank' : target}
    rel={external ? rel ?? 'noopener noreferrer' : rel}
    className={`editorial-link inline-flex items-center gap-1.5 text-ink-secondary hover:text-accent transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm ${className}`}
    {...props}
  >
    {children}
  </a>
);
