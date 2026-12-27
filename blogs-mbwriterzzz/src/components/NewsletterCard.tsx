import React, { useState } from 'react';
import { Mail } from 'lucide-react';

export const NewsletterCard: React.FC = () => {
  const [email, setEmail] = useState('');
  const [noted, setNoted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNoted(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="rounded-2xl border border-accent-border bg-surface p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
    >
      <div className="space-y-2 max-w-xl">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Newsletter · Coming Soon</span>
        </div>
        <h2 id="newsletter-heading" className="font-serif text-2xl sm:text-3xl text-ink">
          Notes on cinema, AI &amp; digital publishing.
        </h2>
        <p className="text-sm text-ink-secondary">
          Newsletter delivery is prepared for future email provider integration. No emails are stored or sent from this static preview yet.
        </p>
      </div>

      <div className="w-full lg:w-auto lg:min-w-[340px]">
        {noted ? (
          <div className="rounded-xl border border-line-strong bg-surface-elevated p-4 text-xs font-mono text-ink-secondary">
            Newsletter signup is not yet connected to a mailing service. Check back once live subscription delivery is enabled.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-surface-elevated border border-line-strong text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-xl bg-accent-strong hover:bg-accent-strong-hover text-on-accent text-xs font-mono font-semibold shrink-0 transition-colors cursor-pointer"
            >
              Notify Me
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
