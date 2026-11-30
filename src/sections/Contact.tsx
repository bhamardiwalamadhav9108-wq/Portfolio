import React, { useState } from 'react';
import '../styles/editorial.css';
import { sounds } from '../utils/soundEffects';
import { navigationData } from '../data/navigation';
import { WhatsAppIcon, GmailIcon, LinkedInIcon } from '../components/Icons';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';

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

  return (
    <section
      id="contact"
      className="editorial-section relative py-20 sm:py-24 lg:py-32 bg-[#080D1B]/30 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionIntro
          index="05"
          label="CONTACT"
          titlePrefix="Let's build something"
          titleEmphasis="meaningful."
          subtitle="Open to thoughtful conversations around business development, AI workflows, product experiments, and interdisciplinary collaborations."
        />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left">
            {/* Left Column: Direct Channels List */}
            <div className="lg:col-span-5">
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {/* LinkedIn */}
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sounds.playNavHover()}
                  onClick={() => sounds.playNavClick()}
                  className="py-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <LinkedInIcon className="w-4.5 h-4.5 text-[#38BDF8] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-medium text-[#F5F2FF] group-hover:text-white transition-colors">
                        LinkedIn
                      </div>
                      <div className="text-xs font-mono text-[#8E92A8] truncate">
                        /in/madhav-bhamardiwala
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8E92A8] group-hover:text-[#A66BFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>

                {/* Email */}
                <div className="py-5 flex items-center justify-between gap-4">
                  <a
                    href={`mailto:${emailAddress}`}
                    onMouseEnter={() => sounds.playNavHover()}
                    onClick={() => sounds.playNavClick()}
                    className="flex items-center gap-4 min-w-0 group flex-1"
                  >
                    <GmailIcon className="w-4.5 h-4.5 text-[#A66BFF] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-medium text-[#F5F2FF] group-hover:text-white transition-colors">
                        Email
                      </div>
                      <div className="text-xs font-mono text-[#8E92A8] truncate">
                        {emailAddress}
                      </div>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-[#B8B8C8] hover:text-white border border-white/[0.1] hover:border-[#A66BFF]/50 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sounds.playNavHover()}
                  onClick={() => sounds.playNavClick()}
                  className="py-5 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <WhatsAppIcon className="w-4.5 h-4.5 text-[#34D399] shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-medium text-[#F5F2FF] group-hover:text-white transition-colors">
                        WhatsApp
                      </div>
                      <div className="text-xs font-mono text-[#8E92A8]">
                        Direct conversation
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8E92A8] group-hover:text-[#34D399] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Column: Clean Message Composer */}
            <div className="lg:col-span-7">
              <form onSubmit={handleEmailSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E92A8] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#050810]/80 border border-white/[0.1] text-sm text-[#F5F2FF] placeholder-white/25 focus:outline-none focus:border-[#A66BFF] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E92A8] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#050810]/80 border border-white/[0.1] text-sm text-[#F5F2FF] placeholder-white/25 focus:outline-none focus:border-[#A66BFF] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E92A8] mb-2"
                  >
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="What would you like to explore together?"
                    className="w-full px-4 py-3 rounded-xl bg-[#050810]/80 border border-white/[0.1] text-sm text-[#F5F2FF] placeholder-white/25 focus:outline-none focus:border-[#A66BFF] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#8E92A8] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note..."
                    className="w-full px-4 py-3 rounded-xl bg-[#050810]/80 border border-white/[0.1] text-sm text-[#F5F2FF] placeholder-white/25 focus:outline-none focus:border-[#A66BFF] transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    onMouseEnter={() => sounds.playNavHover()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppDirect}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-mono text-[#F5F2FF] bg-[#050810]/80 border border-white/15 hover:border-[#34D399]/60 transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#34D399]" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
