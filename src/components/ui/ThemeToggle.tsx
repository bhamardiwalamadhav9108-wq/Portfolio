import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

/**
 * Accessible >= 44px theme switcher between Dark and Light modes.
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const nextLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
      className={`min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-2 rounded-xl bg-surface border border-line-strong text-ink-secondary hover:text-ink hover:border-accent-border hover:bg-accent-soft transition-[background-color,border-color,color,transform] duration-[var(--duration-fast)] cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
      )}
      {showLabel && (
        <span className="font-mono text-xs">{isDark ? 'Light' : 'Dark'}</span>
      )}
    </button>
  );
};
