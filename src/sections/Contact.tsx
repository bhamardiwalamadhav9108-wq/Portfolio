import React, { useState } from 'react';
import { sounds } from '../utils/soundEffects';
import { navigationData } from '../data/navigation';
import { WhatsAppIcon, GmailIcon, LinkedInIcon } from '../components/Icons';
import { ArrowUpRight, Send, Sparkles } from 'lucide-react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailAddress = 'madhavbhamardiwala@gmail.com';

  const handleCopyEmail = () => {
    sounds.playButtonClick();
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playButtonClick();

    const formattedSubject = encodeURIComponent(
      subject.trim() || `Inquiry from ${name || 'Strategic Partner'} via Portfolio`
    );
    const formattedBody = encodeURIComponent(
      `Name: ${name || 'N/A'}\nEmail: ${email || 'N/A'}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${emailAddress}?subject=${formattedSubject}&body=${formattedBody}`;
  };

  const handleWhatsAppDirect = () => {
    sounds.playButtonClick();
    const text = encodeURIComponent(
      `Hello Madhav, my name is ${name || 'a visitor'} (${email || 'email not provided'}). I reviewed your portfolio regarding: ${subject || 'AI & Sustainable Business Collaboration'}. ${message}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#080D1B]/50 border-t border-white/[0.06] overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050810] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
            <span>// INQUIRY &amp; DIALOGUE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
            Initiate a{' '}
            <span className="italic font-serif font-normal text-[#A66BFF]">Conversation</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B8B8C8] max-w-xl">
            Exploring new venture collaborations, AI-driven digital transformation, or sustainable product modeling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
          
          {/* Left Column: Direct Communication Hub */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-[#050810]/80 border border-white/[0.06] space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#A66BFF]">
                // DIRECT ENGAGEMENT CHANNELS
              </h3>

              {/* LinkedIn Direct */}
              <a
                href="https://www.linkedin.com/in/madhav-bhamardiwala-9b900137b/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sounds.playNavHover()}
                onClick={() => sounds.playNavClick()}
                className="flex items-center justify-between p-4 rounded-xl bg-[#080D1B] border border-white/10 hover:border-[#A66BFF]/50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#0077b5]/15 border border-[#0077b5]/30 flex items-center justify-center text-[#38bdf8]">
                    <LinkedInIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#F5F2FF] group-hover:text-white">
                      LinkedIn Profile
                    </h4>
                    <p className="text-xs font-mono text-[#8E92A8]">
                      /in/madhav-bhamardiwala
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8E92A8] group-hover:text-[#A66BFF] transition-colors" />
              </a>

              {/* WhatsApp Direct */}
              <a
                href={navigationData.socials.find(s => s.icon === 'whatsapp')?.href || 'https://wa.me/'}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sounds.playNavHover()}
                onClick={() => sounds.playNavClick()}
                className="flex items-center justify-between p-4 rounded-xl bg-[#080D1B] border border-white/10 hover:border-[#10B981]/50 transition-all duration-200 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366]">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#F5F2FF] group-hover:text-white">
                      WhatsApp Messaging
                    </h4>
                    <p className="text-xs font-mono text-[#8E92A8]">
                      Instant mobile dispatch
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8E92A8] group-hover:text-[#25D366] transition-colors" />
              </a>

              {/* Email Direct */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#080D1B] border border-white/10 hover:border-[#A66BFF]/40 transition-all duration-200">
                <div className="flex items-center gap-3.5 overflow-hidden">
                  <div className="w-10 h-10 rounded-lg bg-[#EA4335]/15 border border-[#EA4335]/30 flex items-center justify-center text-[#EA4335] shrink-0">
                    <GmailIcon className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-sm font-semibold text-[#F5F2FF]">
                      Gmail / Email
                    </h4>
                    <p className="text-xs font-mono text-[#8E92A8] truncate">
                      {emailAddress}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-white/[0.04] text-[#B8B8C8] hover:text-white hover:bg-white/[0.08] transition-colors shrink-0"
                >
                  {copiedEmail ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Positioning Statement Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#A66BFF]/10 to-[#347DFF]/10 border border-[#A66BFF]/25">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#A66BFF]" />
                <span className="font-mono text-xs uppercase tracking-wider text-[#A66BFF]">
                  STRATEGIC FOCUS
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                Available for advisory on AI workflow deployment, sustainable business model validation, and interdisciplinary venture incubation.
              </p>
            </div>
          </div>

          {/* Right Column: Transparent Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#050810]/80 border border-white/[0.08] space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[#8E92A8]">
                  // MESSAGE DISPATCH
                </span>
                <span className="text-[11px] font-mono text-[#A66BFF]">
                  DIRECT CLIENT HAND-OFF
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#B8B8C8] mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-[#080D1B] border border-white/10 text-sm text-[#F5F2FF] placeholder-white/20 focus:outline-none focus:border-[#A66BFF] focus:ring-1 focus:ring-[#A66BFF] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#B8B8C8] mb-1.5">
                    YOUR EMAIL
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@enterprise.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#080D1B] border border-white/10 text-sm text-[#F5F2FF] placeholder-white/20 focus:outline-none focus:border-[#A66BFF] focus:ring-1 focus:ring-[#A66BFF] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#B8B8C8] mb-1.5">
                  SUBJECT / VENTURE FOCUS
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. AI Automation & Sustainable Commerce Collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-[#080D1B] border border-white/10 text-sm text-[#F5F2FF] placeholder-white/20 focus:outline-none focus:border-[#A66BFF] focus:ring-1 focus:ring-[#A66BFF] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#B8B8C8] mb-1.5">
                  MESSAGE BRIEF
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding your organization, inquiry, or partnership concept..."
                  className="w-full px-4 py-3 rounded-xl bg-[#080D1B] border border-white/10 text-sm text-[#F5F2FF] placeholder-white/20 focus:outline-none focus:border-[#A66BFF] focus:ring-1 focus:ring-[#A66BFF] transition-all resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="submit"
                  onMouseEnter={() => sounds.playNavHover()}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-95 transition-all shadow-[0_0_20px_rgba(166,107,255,0.3)] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch via Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-xs font-mono text-[#F5F2FF] bg-[#080D1B] border border-[#25D366]/40 hover:border-[#25D366] transition-all cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              <p className="text-[11px] font-mono text-[#8E92A8] text-center sm:text-left">
                * Zero false server promises. Your message is drafted directly into your secure email or WhatsApp client.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
