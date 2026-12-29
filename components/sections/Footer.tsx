'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';

const isValidHttpUrl = (url?: string | null) =>
  typeof url === 'string' && /^https?:\/\//i.test(url.trim());

export default function Footer({
  initialContact,
  initialCTA,
}: {
  initialContact?: any;
  initialCTA?: any;
}) {
  const contact = initialContact || {
    email: 'hello@tebitatech.com',
    phone: '+251 538 527 53',
    location: 'Addis Ababa, Ethiopia',
    githubUrl: 'https://github.com/TAEMZ',
    linkedinUrl: '',
    twitterUrl: '',
  };

  const cta = initialCTA || {
    title: "Let's Talk",
    buttonLabel: 'Send an Email',
    email: contact.email,
  };

  const emailAddress = contact.email || 'hello@tebitatech.com';
  const ctaEmail = cta.email || emailAddress;
  const year = new Date().getFullYear();

  const hasGithub = isValidHttpUrl(contact.githubUrl);
  const hasLinkedin = isValidHttpUrl(contact.linkedinUrl);
  const hasTwitter = isValidHttpUrl(contact.twitterUrl);
  const hasAnySocial = hasGithub || hasLinkedin || hasTwitter;

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="footer"
      className="relative pt-24 pb-12 px-6 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 100%, rgba(2,132,199,0.18), transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Bold Minimalist CTA */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="font-mono text-xs font-semibold tracking-[0.26em] uppercase text-sky-300/80 mb-5">
            Start a Conversation
          </p>
          <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl font-semibold water-ink-light text-[#eaf4ff] mb-6 tracking-[-0.03em] uppercase">
            {cta.title}
          </h2>
          <p className="text-base md:text-lg font-medium water-ink-soft text-[#a8c7de] mb-10 max-w-xl mx-auto leading-relaxed">
            Need a web or mobile app, a custom bot, or AI and MCP integrations? Reach out directly and we will reply.
          </p>

          <a
            href={`mailto:${ctaEmail}`}
            className="droplet-btn inline-flex items-center justify-center gap-2.5 rounded-full font-bold px-10 h-14 text-sm tracking-[0.12em] uppercase"
          >
            {cta.buttonLabel}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Contact & Social Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 py-12 border-t border-sky-300/20">
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.24em] text-sky-300/80 mb-6">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${emailAddress}`}
                  className="inline-flex items-center gap-3 text-base md:text-lg font-semibold water-ink-light text-[#eaf4ff] hover:text-sky-300 transition-colors"
                >
                  <Mail className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{emailAddress}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="water-sink-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono font-semibold border border-sky-300/20 bg-sky-400/5 text-sky-300 hover:bg-sky-400/10 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-base font-medium water-ink-soft text-[#a8c7de] hover:text-sky-300 transition-colors"
                >
                  <Phone className="w-5 h-5 text-sky-400 shrink-0" aria-hidden="true" />
                  <span>{contact.phone}</span>
                </a>
              )}

              {contact.location && (
                <div className="flex items-start gap-3 text-base font-medium water-ink-muted text-[#8cb2cc]">
                  <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="whitespace-pre-line">{contact.location}</p>
                </div>
              )}
            </div>
          </div>

          {hasAnySocial && (
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.24em] text-sky-300/80 mb-6">
                Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                {hasGithub && (
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-sky-300/20 bg-sky-400/5 px-5 py-2.5 text-sm font-semibold text-sky-200 hover:bg-sky-400/10 hover:border-sky-300/40 transition-colors"
                    aria-label="GitHub"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/5 px-5 py-2.5 text-sm font-semibold text-sky-200 hover:bg-sky-400/10 hover:border-sky-300/40 transition-colors"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                )}
                {hasTwitter && (
                  <a
                    href={contact.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/5 px-5 py-2.5 text-sm font-semibold text-sky-200 hover:bg-sky-400/10 hover:border-sky-300/40 transition-colors"
                    aria-label="X"
                  >
                    X
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="pt-8 border-t border-sky-300/10 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-xs water-ink-muted text-[#7aa3bf]">
          <p>© {year} TEBITA TECH. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#footer" className="hover:text-sky-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#footer" className="hover:text-sky-300 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
