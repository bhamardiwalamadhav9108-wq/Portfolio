import React from 'react';
import { sounds } from '../utils/soundEffects';
import { Atom, Dna, Cpu, TrendingUp, CheckCircle, Quote } from 'lucide-react';

const pillars = [
  {
    title: 'Physics & First Principles',
    description: 'Deconstructing complex business problems to fundamental physical and economic truths before synthesizing novel solutions.',
    icon: Atom,
    accent: '#347DFF',
  },
  {
    title: 'Biological & Circular Systems',
    description: 'Modeling business value chains on ecological durability, waste elimination, and closed-loop regenerative unit economics.',
    icon: Dna,
    accent: '#10B981',
  },
  {
    title: 'AI & Cognitive Automation',
    description: 'Harnessing generative models, multi-agent frameworks, and computational leverage to scale enterprise capacity without bloated overhead.',
    icon: Cpu,
    accent: '#A66BFF',
  },
  {
    title: 'Venture & Market Creation',
    description: 'Validating real-world customer demand, testing go-to-market mechanics, and commercializing interdisciplinary technologies.',
    icon: TrendingUp,
    accent: '#F59E0B',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Eyebrow & Title */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
            <span>// THE INTERDISCIPLINARY MINDSET</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
            About Madhav Bhamardiwala &amp;{' '}
            <span className="italic font-serif font-normal text-[#A66BFF]">The Vision</span>
          </h2>
        </div>

        {/* 2-Column Grid: Narrative and Core Thesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#F5F2FF] leading-relaxed font-normal">
              I am a business developer, interdisciplinary builder, and venture strategist. Rather than viewing technology through an isolated engineering lens, I look at it as an instrument to architect <span className="text-[#A66BFF] font-medium">durable, sustainable, and economically resilient enterprises</span>.
            </p>

            <p className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed">
              My background integrates foundational science—including physics and biology—with modern software architecture and artificial intelligence. This synthesis allows me to approach business development from first principles: identifying unaddressed friction in existing markets, evaluating genuine unit economics, and deploying AI automation to build lean, scalable ventures.
            </p>

            {/* Quote Callout */}
            <div className="relative p-6 rounded-2xl bg-[#080D1B] border border-[#A66BFF]/30 my-8 shadow-[0_0_30px_rgba(166,107,255,0.08)]">
              <Quote className="w-8 h-8 text-[#A66BFF]/40 mb-3" />
              <p className="text-base sm:text-lg italic font-serif text-[#F5F2FF] leading-snug">
                "Technology should not just make businesses faster. It should help businesses become smarter, more sustainable, and more valuable."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-6 h-[1px] bg-[#A66BFF]" />
                <span className="text-xs font-mono text-[#A66BFF] uppercase tracking-wider">
                  Madhav Bhamardiwala — Brand Philosophy
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed">
              Whether building direct-to-consumer artisanal brands like <span className="text-white font-medium">Knotique</span>, developing procedural software architectures like <span className="text-white font-medium">SWAFlibs</span>, or exploring interplanetary health monitoring through <span className="text-white font-medium">VITALIS</span>, each endeavor reflects an unwavering commitment to thoughtful engineering and sustainable commercialization.
            </p>

            {/* Checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {[
                'First-principles market opportunity scouting',
                'Autonomous agent & LLM workflow integration',
                'Zero-waste & circular unit economic modeling',
                'Cross-domain technology translation',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F2FF]">
                  <CheckCircle className="w-4 h-4 text-[#A66BFF] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interdisciplinary Pillars */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#B8B8C8] mb-4">
              // DISCIPLINARY SYNERGY
            </h3>

            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="p-5 rounded-2xl bg-[#080D1B]/70 border border-white/[0.06] hover:border-[#A66BFF]/40 transition-all duration-300 group hover:-translate-x-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#050810] border border-white/10 flex items-center justify-center text-[#A66BFF] group-hover:border-[#A66BFF]/60 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-[#F5F2FF] group-hover:text-white transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#8E92A8] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
