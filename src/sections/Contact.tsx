import React, { useState } from 'react';
import '../styles/editorial.css';
import { sounds } from '../utils/soundEffects';
import { navigationData } from '../data/navigation';
import { WhatsAppIcon, GmailIcon, LinkedInIcon, GitHubIcon } from '../components/Icons';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Button } from '../components/ui';
import { auditedGitHubAccounts } from '../data/githubRepos';
import { ArrowUpRight, Check, Copy, FileText, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailAddress = 'madhavbhamardiwala@gmail.com';
  const linkedInUrl =
    navigationData.socials.find((s) => s.icon === 'linkedin')?.href ||
    'https://www.linkedin.com/in/madhav-bhamardiwala-9b900137b/';
  const whatsappUrl =
    navigationData.socials.find((s) => s.icon === 'whatsapp')?.href ||
    'https://wa.me/';

  const handleCopyEmail = () => {
    sounds.playButtonClick();
    navigator.clipboard?.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playButtonClick();

    const formattedSubject = encodeURIComponent(
      subject.trim() || `Inquiry from ${name || 'Portfolio Visitor'}`
    );
    const formattedBody = encodeURIComponent(
      `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${emailAddress}?subject=${formattedSubject}&body=${formattedBody}`;
  };

  const handleWhatsAppDirect = () => {
    sounds.playButtonClick();
    const text = encodeURIComponent(
      `Hello Madhav, my name is ${name || 'a visitor'} (${email || 'email not provided'}). Regarding: ${subject || 'Collaboration & Venture Discussion'}. ${message}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const inputClassName =
    'w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface border border-line-strong text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 transition-colors';

  return (
    <section
      id="contact"
      className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-t border-line overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="09"
          label="CONTACT"
          titlePrefix="Let's build something"
          titleEmphasis="meaningful."
          subtitle="Open to conversations around AI-native web development, multi-agent automation, product builds, and digital commerce collaborations."
        />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            <div className="lg:col-span-5">
              <div className="divide-y divide-line border-y border-line">
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sounds.playNavHover()}
                  onClick={() => sounds.playNavClick()}
                  className="py-5 min-h-[64px] flex items-center justify-between gap-4 group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <LinkedInIcon className="w-5 h-5 text-[var(--color-info)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-base font-medium text-ink group-hover:text-accent transition-colors">
                        LinkedIn
                      </div>
                      <div className="text-xs font-mono text-ink-muted truncate">
                        /in/madhav-bhamardiwala
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" aria-hidden="true" />
                </a>

                <div className="py-5 flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${emailAddress}`}
                    onMouseEnter={() => sounds.playNavHover()}
                    onClick={() => sounds.playNavClick()}
                    className="flex items-center gap-4 min-w-0 group flex-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <GmailIcon className="w-5 h-5 text-accent shrink-0" />
                    <div className="min-w-0">
                      <div className="text-base font-medium text-ink group-hover:text-accent transition-colors">
                        Email
                      </div>
                      <div className="text-xs font-mono text-ink-muted truncate">
                        {emailAddress}
                      </div>
                    </div>
                  </a>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? 'Email copied to clipboard' : 'Copy email address'}
                    className="font-mono text-xs shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--color-success)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sounds.playNavHover()}
                  onClick={() => sounds.playNavClick()}
                  className="py-5 min-h-[64px] flex items-center justify-between gap-4 group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <WhatsAppIcon className="w-5 h-5 text-[var(--color-success)] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-base font-medium text-ink group-hover:text-accent transition-colors">
                        WhatsApp
                      </div>
                      <div className="text-xs font-mono text-ink-muted">
                        Direct conversation
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-[var(--color-success)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" aria-hidden="true" />
                </a>

                <div className="py-5 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <a
                      href="https://github.com/Itisnotme9108"
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sounds.playNavHover()}
                      onClick={() => sounds.playNavClick()}
                      className="flex items-center gap-4 min-w-0 group flex-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <GitHubIcon className="w-5 h-5 text-accent shrink-0" />
                      <div className="min-w-0">
                        <div className="text-base font-medium text-ink group-hover:text-accent transition-colors">
                          GitHub
                        </div>
                        <div className="text-xs font-mono text-ink-muted truncate">
                          Public profiles across 5 audited accounts
                        </div>
                      </div>
                    </a>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pl-9">
                    {auditedGitHubAccounts.map((acct) => (
                      <a
                        key={acct.account}
                        href={acct.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sounds.playNavClick()}
                        className="px-2.5 py-1 rounded-full bg-surface border border-line hover:border-accent-border font-mono text-[11px] text-ink-secondary hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {acct.account} ({acct.publicRepoCount})
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  href={`mailto:${emailAddress}?subject=Resume%20Request%20%7C%20Madhav%20Bhamardiwala`}
                  onMouseEnter={() => sounds.playNavHover()}
                  onClick={() => sounds.playNavClick()}
                  className="py-5 min-h-[64px] flex items-center justify-between gap-4 group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <FileText className="w-5 h-5 text-[var(--color-warning)] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-base font-medium text-ink group-hover:text-accent transition-colors">
                        Resume
                      </div>
                      <div className="text-xs font-mono text-ink-muted truncate">
                        PDF pending upload · Request via email
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-[var(--color-warning)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleEmailSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
                  >
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What would you like to explore together?"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note..."
                    className={`${inputClassName} resize-none`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    onMouseEnter={() => sounds.playNavHover()}
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </Button>

                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleWhatsAppDirect}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="font-mono text-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[var(--color-success)]" />
                    <span>Send via WhatsApp</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
