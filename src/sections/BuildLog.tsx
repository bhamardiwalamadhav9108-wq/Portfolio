import React from 'react';
import '../styles/editorial.css';
import { buildLogEntries, type BuildLogEntry } from '../data/portfolioExtensions';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, Activity } from 'lucide-react';

const statusTone: Record<BuildLogEntry['status'], TagTone> = {
  'Audit Verified': 'success',
  Updated: 'info',
  'In Progress': 'accent',
  Active: 'success',
};

export const BuildLog: React.FC = () => (
  <section
    id="build-log"
    className="editorial-section relative py-20 sm:py-24 overflow-x-clip"
  >
    <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
      <SectionIntro
        index="04"
        label="BUILD LOG"
        titlePrefix="What I'm actively"
        titleEmphasis="building now."
        subtitle="Chronological snapshot drawn directly from verified GitHub repository activity and live audit checks—zero fabricated timelines or vanity metrics."
        rightMeta={
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
            <Activity className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{buildLogEntries.length} Recent Entries</span>
          </span>
        }
      />

      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {buildLogEntries.map((entry) => (
            <article
              key={entry.id}
              onMouseEnter={() => sounds.playCardHover()}
              className="gradient-border-card rounded-2xl p-6 flex flex-col h-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs text-accent font-semibold tracking-wider">
                  {entry.date}
                </span>
                <Tag
                  tone={statusTone[entry.status]}
                  dot
                  pulseDot={entry.status === 'In Progress' || entry.status === 'Active'}
                  className="text-[11px] px-2 py-0.5"
                >
                  {entry.status}
                </Tag>
              </div>

              <h3 className="text-lg font-semibold text-ink leading-snug mb-2">
                {entry.title}
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                {entry.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-surface-elevated border border-line font-mono text-[11px] text-ink-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-line">
                {entry.sourceUrl ? (
                  <TextLink
                    href={entry.sourceUrl}
                    external
                    onClick={() => sounds.playNavClick()}
                    className="font-mono text-xs text-ink-secondary break-all"
                  >
                    <span>{entry.sourceLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                  </TextLink>
                ) : (
                  <span className="font-mono text-xs text-ink-muted">{entry.sourceLabel}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
