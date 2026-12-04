import React from 'react';
import { getButtonClasses, type ButtonSize, type ButtonVariant } from './buttonStyles';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Primary interactive button primitive meeting >= 44px touch-target guidelines.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', type = 'button', children, ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  )
);
Button.displayName = 'Button';

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
}

/**
 * Anchor rendered with consistent Button states and optional external rel attributes.
 */
export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  (
    { variant = 'primary', size = 'md', external = false, className = '', rel, target, children, ...props },
    ref
  ) => (
    <a
      ref={ref}
      target={external ? target ?? '_blank' : target}
      rel={external ? rel ?? 'noopener noreferrer' : rel}
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  )
);
ButtonLink.displayName = 'ButtonLink';
