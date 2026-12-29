'use client';

import { Quote } from 'lucide-react';

const FALLBACK_TESTIMONIALS = [
  {
    quote:
      "Tebita Tech didn't just build our platform; they engineered a reliable operational backbone. The efficiency gains are measurable across every team.",
    author: 'Sarah Chen',
    role: 'CTO, Nexus Dynamics',
    company: 'FinTech',
  },
  {
    quote:
      'We were drowning in manual handoffs. They unified our data pipelines and turned our reporting into a live decision tool.',
    author: 'Marcus Thorne',
    role: 'Director of Operations',
    company: 'Global Logistics',
  },
  {
    quote:
      'Clean architecture that scaled smoothly through our biggest release. Rare to find engineering this disciplined and dependable.',
    author: 'Elena Rodriguez',
    role: 'VP of Engineering',
    company: 'HealthStream',
  },
  {
    quote:
      'From discovery to deployment, communication stayed crystal clear. Our automated workflows now run quietly around the clock.',
    author: 'Daniel Bekele',
    role: 'Head of Product',
    company: 'Addis Commerce',
  },
];

function TestimonialItem({
  item,
}: {
  item: { quote: string; author: string; role: string; company?: string };
}) {
  return (
    <figure className="shrink-0 w-[320px] sm:w-[400px] md:w-[440px] mx-3 p-6 md:p-7 rounded-2xl water-card flex flex-col justify-between min-h-[220px] whitespace-normal">
      <div>
        <Quote
          className="w-6 h-6 text-sky-400/50 mb-4"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <blockquote className="text-sm md:text-base font-normal water-ink-light text-[#eaf4ff]/90 leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <figcaption className="mt-6 pt-4 border-t border-sky-300/10 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm font-semibold water-ink-light text-[#eaf4ff] truncate">
            {item.author}
          </div>
          <div className="text-xs font-mono water-ink-muted text-[#7aa3bf] truncate mt-0.5">
            {item.role}
          </div>
        </div>
        {item.company && (
          <span className="shrink-0 text-[11px] font-mono uppercase tracking-[0.14em] text-sky-300/80">
            {item.company}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

export default function Testimonials({
  initialTestimonials,
}: {
  initialTestimonials?: any[];
}) {
  const baseTestimonials =
    initialTestimonials && initialTestimonials.length > 0
      ? initialTestimonials.map((t: any) => ({
          quote: t.quote,
          author: t.author,
          role: t.role,
          company: t.company,
        }))
      : FALLBACK_TESTIMONIALS;

  // Repeat items enough times so the single half-track is wider than any desktop screen
  const halfTrack =
    baseTestimonials.length >= 4
      ? baseTestimonials
      : [...baseTestimonials, ...baseTestimonials];

  return (
    <section
      aria-label="Client testimonials"
      className="relative py-24 md:py-28 border-t border-sky-300/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 45%, rgba(56,189,248,0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mb-12">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-sky-300/80 mb-3">
          Client Feedback
        </p>
        <h2 className="text-3xl md:text-5xl font-bold water-ink-light text-[#eaf4ff] tracking-tight">
          Voices
        </h2>
        <p className="mt-3 text-sm md:text-base water-ink-soft text-[#a8c7de] max-w-xl">
          Perspectives from teams running our automations, APIs, and web platforms in production.
        </p>
      </div>

      {/* Seamless horizontal auto-scrolling marquee (pauses on hover/focus) */}
      <div className="relative z-10 marquee-container marquee-mask overflow-hidden py-3">
        <div className="marquee-track-left marquee-track-slow">
          {halfTrack.map((item, idx) => (
            <TestimonialItem key={`a-${idx}`} item={item} />
          ))}
          {halfTrack.map((item, idx) => (
            <div key={`b-${idx}`} aria-hidden="true">
              <TestimonialItem item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
