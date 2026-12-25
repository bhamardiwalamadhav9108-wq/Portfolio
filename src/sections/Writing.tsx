import React from 'react';
import '../styles/editorial.css';
import { writingEntries, type WritingEntry } from '../data/portfolioExtensions';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';

const writingStatusTone: Record<WritingEntry['status'], TagTone> = {
  Published: 'success',
  'Public Docs': 'info',
  'Pending Publication': 'neutral',
};

export const Writing: React.FC = () => (
  <section
    id="writing"
    className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-y border-line overflow-x-clip"
  >
    <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
      <SectionIntro
        index="07"
        label="WRITING & INSIGHTS"
        titlePrefix="Public notes, docs and"
        titleEmphasis="upcoming essays."
        subtitle="Separating published sites and public technical documentation from planned write-ups still awaiting publication—no fabricated articles or readership numbers."
        rightMeta={
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-muted">
            <BookOpen className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{writingEntries.length} Entries</span>
          </span>
        }
      />

      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-left">
          {writingEntries.map((item) => (
            <article
              key={item.id}
              onMouseEnter={() => sounds.playCardHover()}
              className="gradient-border-card rounded-2xl p-6 flex flex-col h-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent">
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.kind}</span>
                </span>
                <Tag tone={writingStatusTone[item.status]} dot className="text-[11px] px-2 py-0.5">
                  {item.status}
                </Tag>
              </div>

              <h3 className="text-xl font-semibold text-ink leading-snug mb-2.5">
                {item.title}
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed mb-5 flex-1">
                {item.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-surface-elevated border border-line font-mono text-[11px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.url ? (
                  <TextLink
                    href={item.url}
                    external
                    onClick={() => sounds.playNavClick()}
                    className="font-mono text-xs text-accent shrink-0"
                  >
                    <span>{item.urlLabel || 'Read'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </TextLink>
                ) : (
                  <span className="font-mono text-xs text-ink-muted shrink-0">
                    Evidence / link pending
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
