import React, { useMemo, useState } from 'react';
import '../styles/editorial.css';
import {
  GITHUB_AUDIT_DATE,
  REPO_LANGUAGES,
  REPO_STATUSES,
  auditedGitHubAccounts,
  publicGitHubRepos,
  type AuditedGitHubAccount,
  type PublicGitHubRepo,
  type RepoStatus,
} from '../data/githubRepos';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { GitHubIcon } from '../components/Icons';
import { Button, Tag, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import {
  Archive,
  Clock,
  ExternalLink,
  GitFork,
  RotateCcw,
  Search,
  Star,
  X,
} from 'lucide-react';

const statusToneMap: Record<RepoStatus, TagTone> = {
  Live: 'success',
  Prototype: 'info',
  Experiment: 'accent',
  Archived: 'warning',
  'Documentation only': 'neutral',
};

const languageDotVar: Record<string, string> = {
  TypeScript: 'var(--color-info)',
  JavaScript: 'var(--color-warning)',
  Python: 'var(--color-success)',
  HTML: 'var(--color-accent)',
};

function formatIsoDate(iso: string): string {
  const match = iso.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : iso;
}

export const RepoLab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [accountFilter, setAccountFilter] = useState<'All' | AuditedGitHubAccount>('All');
  const [languageFilter, setLanguageFilter] = useState<'All' | string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | RepoStatus>('All');
  const [forksOnly, setForksOnly] = useState(false);

  const filteredRepos = useMemo<PublicGitHubRepo[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return publicGitHubRepos.filter((repo) => {
      if (accountFilter !== 'All' && repo.account !== accountFilter) return false;
      const lang = repo.language ?? 'Unspecified';
      if (languageFilter !== 'All' && lang !== languageFilter) return false;
      if (statusFilter !== 'All' && repo.status !== statusFilter) return false;
      if (forksOnly && !repo.isFork) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        repo.full_name.toLowerCase().includes(q) ||
        repo.account.toLowerCase().includes(q) ||
        repo.introduction.toLowerCase().includes(q) ||
        (repo.language ?? '').toLowerCase().includes(q) ||
        repo.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, accountFilter, languageFilter, statusFilter, forksOnly]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    accountFilter !== 'All' ||
    languageFilter !== 'All' ||
    statusFilter !== 'All' ||
    forksOnly;

  const resetFilters = () => {
    sounds.playButtonClick();
    setSearchQuery('');
    setAccountFilter('All');
    setLanguageFilter('All');
    setStatusFilter('All');
    setForksOnly(false);
  };

  return (
    <section
      id="repo-lab"
      className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-y border-line overflow-x-clip"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="03"
          label="PUBLIC REPO LAB"
          titlePrefix="Verified public code across"
          titleEmphasis="five GitHub accounts."
          subtitle={`Audited on ${GITHUB_AUDIT_DATE} via GitHub REST API. Includes strictly private: false repositories only—no private repos, fabricated descriptions, or invented metrics.`}
          rightMeta={
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {publicGitHubRepos.length} Public Repos · {auditedGitHubAccounts.length} Accounts
            </span>
          }
        />

        {/* Account Audit Summary Strip */}
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8 text-left">
            {auditedGitHubAccounts.map((entry) => {
              const isSelected = accountFilter === entry.account;
              return (
                <button
                  key={entry.account}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    sounds.playNavClick();
                    setAccountFilter((prev) => (prev === entry.account ? 'All' : entry.account));
                  }}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-[border-color,background-color,box-shadow] duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected
                      ? 'bg-accent-soft border-accent-border shadow-[var(--shadow-sm)]'
                      : 'glass-surface hover:border-accent-border'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-semibold text-ink truncate">
                      {entry.account}
                    </span>
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded-full shrink-0 border ${
                        entry.publicRepoCount > 0
                          ? 'text-accent bg-accent-soft border-accent-border'
                          : 'text-ink-muted bg-surface-elevated border-line'
                      }`}
                    >
                      {entry.publicRepoCount}
                    </span>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-snug line-clamp-2">
                    {entry.note}
                  </p>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Compact Search & Filter Bar */}
        <div className="glass-surface rounded-2xl p-4 sm:p-5 mb-8 space-y-4 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search public GitHub repositories"
                placeholder="Search repos by name, account, language, or README..."
                className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl bg-surface border border-line-strong text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear repository search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[32px] min-h-[32px] inline-flex items-center justify-center rounded-lg text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-ink-muted">
                Showing {filteredRepos.length} of {publicGitHubRepos.length}
              </span>
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={resetFilters} className="font-mono text-xs px-3">
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-line">
            {/* Language Chips */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter repositories by language">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mr-1">
                Language:
              </span>
              {(['All', ...REPO_LANGUAGES] as const).map((lang) => {
                const active = languageFilter === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      sounds.playNavClick();
                      setLanguageFilter(lang);
                    }}
                    className={`min-h-[34px] px-3 rounded-full font-mono text-xs border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active
                        ? 'bg-accent-soft border-accent-border text-ink font-medium'
                        : 'bg-surface border-line text-ink-muted hover:text-ink hover:border-line-strong'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>

            {/* Status Chips */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter repositories by status">
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mr-1">
                Status:
              </span>
              {(['All', ...REPO_STATUSES] as const).map((status) => {
                const active = statusFilter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      sounds.playNavClick();
                      setStatusFilter(status);
                    }}
                    className={`min-h-[34px] px-3 rounded-full font-mono text-xs border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active
                        ? 'bg-accent-soft border-accent-border text-ink font-medium'
                        : 'bg-surface border-line text-ink-muted hover:text-ink hover:border-line-strong'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}

              <button
                type="button"
                aria-pressed={forksOnly}
                onClick={() => {
                  sounds.playNavClick();
                  setForksOnly((prev) => !prev);
                }}
                className={`min-h-[34px] px-3 rounded-full font-mono text-xs border inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  forksOnly
                    ? 'bg-accent-soft border-accent-border text-ink font-medium'
                    : 'bg-surface border-line text-ink-muted hover:text-ink hover:border-line-strong'
                }`}
              >
                <GitFork className="w-3 h-3" aria-hidden="true" />
                <span>Forks only</span>
              </button>
            </div>
          </div>
        </div>

        {/* Repo Cards Grid / Empty State */}
        {filteredRepos.length === 0 ? (
          <div className="glass-surface rounded-2xl p-10 sm:p-14 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl mx-auto bg-accent-soft border border-accent-border flex items-center justify-center text-accent">
              <GitHubIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-ink">
              No public repositories match those filters
            </h3>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Try clearing the search query or switching account/status filters. Note that private repositories are intentionally excluded.
            </p>
            <div>
              <Button variant="secondary" size="sm" onClick={resetFilters} className="font-mono text-xs">
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset all filters</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 text-left">
            {filteredRepos.map((repo) => (
              <article
                key={repo.full_name}
                onMouseEnter={() => sounds.playCardHover()}
                className="gradient-border-card rounded-2xl p-5 flex flex-col h-full min-w-0"
              >
                {/* Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-elevated border border-line font-mono text-[11px] text-ink-secondary max-w-full truncate">
                    <GitHubIcon className="w-3 h-3 text-accent shrink-0" />
                    <span className="truncate">{repo.account}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {repo.isFork && (
                      <Tag tone="warning" className="text-[11px] px-2 py-0.5">
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3 h-3" aria-hidden="true" />
                          Fork
                        </span>
                      </Tag>
                    )}
                    {repo.isArchived && (
                      <Tag tone="warning" className="text-[11px] px-2 py-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Archive className="w-3 h-3" aria-hidden="true" />
                          Archived
                        </span>
                      </Tag>
                    )}
                    <Tag
                      tone={statusToneMap[repo.status]}
                      dot
                      pulseDot={repo.status === 'Live'}
                      className="text-[11px] px-2 py-0.5"
                    >
                      {repo.status}
                    </Tag>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-ink tracking-tight break-words">
                  {repo.name}
                </h3>
                <p className="font-mono text-[11px] text-ink-muted mb-3 break-all">
                  {repo.full_name}
                </p>

                {/* Truthful Introduction */}
                <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                  {repo.introduction}
                </p>

                {/* Audit / Homepage Notes */}
                {(repo.auditNote || repo.homepageAuditNote) && (
                  <div className="mb-4 px-3 py-2 rounded-xl bg-surface-elevated border border-line text-[11px] font-mono text-ink-muted space-y-1">
                    {repo.auditNote && <p>{repo.auditNote}</p>}
                    {repo.homepageAuditNote && <p>{repo.homepageAuditNote}</p>}
                  </div>
                )}

                {/* Language & Topics */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-elevated border border-line font-mono text-xs text-ink-secondary">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          languageDotVar[repo.language ?? ''] ?? 'var(--text-muted)',
                      }}
                    />
                    <span>{repo.language ?? 'Unspecified'}</span>
                  </span>
                  {repo.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded bg-surface border border-line font-mono text-[11px] text-ink-muted"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                {/* Meta Row */}
                <div className="pt-3.5 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted mb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1" title="Stars">
                      <Star className="w-3.5 h-3.5" aria-hidden="true" />
                      {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1" title="Forks">
                      <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                      {repo.forks}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1" title="Last updated on GitHub">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {formatIsoDate(repo.updated_at)}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playButtonClick()}
                    className="flex-1 min-h-[42px] px-3.5 inline-flex items-center justify-center gap-2 rounded-xl bg-accent-soft hover:bg-accent-strong text-ink hover:text-on-accent border border-accent-border font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>View on GitHub</span>
                  </a>

                  {repo.verifiedLiveUrl && (
                    <a
                      href={repo.verifiedLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sounds.playButtonClick()}
                      aria-label={`Open verified live site for ${repo.name}`}
                      className="min-h-[42px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--color-success-soft)] text-[var(--color-success)] border border-[var(--color-success-border)] hover:border-accent-border font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
