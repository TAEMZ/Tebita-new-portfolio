'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ChevronRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { industries, IndustrySlug } from '@/lib/industries-data';
import { Button } from '@/components/ui/button';

const INDUSTRY_HERO_IMAGES: Record<IndustrySlug, string> = {
  'retail-ecommerce':
    'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
  fintech:
    'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'transportation-logistics':
    'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=1200',
  enterprises:
    'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200',
  edtech:
    'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200',
  healthcare:
    'https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=1200',
  automotive:
    'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1200',
  startups:
    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'travel-hospitality':
    'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'real-estate':
    'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'on-demand':
    'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'government-public-sector':
    'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const SOLUTION_POOLS: Partial<Record<IndustrySlug, string[]>> = {
  'transportation-logistics': [
    'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1000',
  ],
  fintech: [
    'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1000',
  ],
  'retail-ecommerce': [
    'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1000',
    'https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=1000',
  ],
};

const GENERAL_SOLUTION_IMAGES = [
  'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1000',
];

function getSolutionImage(slug: IndustrySlug, title: string, idx: number): string {
  const dedicated = SOLUTION_POOLS[slug];
  if (dedicated && dedicated[idx]) return dedicated[idx];
  const t = title.toLowerCase();
  if (/edu|learn|student|course/.test(t))
    return 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/health|patient|medical|clinic/.test(t))
    return 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/car|auto|vehicle|maintenance/.test(t))
    return 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/hotel|guest|booking|travel|room/.test(t))
    return 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/property|estate|tenant|lease/.test(t))
    return 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/gov|public|citizen|compliance|document/.test(t))
    return 'https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/team|crm|onboard|department|startup/.test(t))
    return 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/route|map|track|dispatch|delivery/.test(t))
    return 'https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/security|fraud|kyc|auth/.test(t))
    return 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1000';
  if (/payment|billing|revenue|finance/.test(t))
    return 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=1000';
  return GENERAL_SOLUTION_IMAGES[idx % GENERAL_SOLUTION_IMAGES.length];
}

function SolutionRow({
  solution,
  image,
  reversed,
}: {
  solution: { title: string; description: string; benefits: string[] };
  image: string;
  reversed: boolean;
}) {
  const [activeBenefit, setActiveBenefit] = useState<string | null>(null);
  const [cardFocused, setCardFocused] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleCardMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(yPct - 0.5) * 5,
      rotateY: (xPct - 0.5) * 5,
    });
    setGlare({ x: xPct * 100, y: yPct * 100, active: true });
  };

  const handleCardLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
    >
      {/* Interactive 3D Tilt Photo Card */}
      <div className={`lg:col-span-6 perspective-1200 ${reversed ? 'lg:order-2' : ''}`}>
        <button
          type="button"
          onClick={() => setCardFocused((v) => !v)}
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
          aria-pressed={cardFocused}
          aria-label={`Highlight details for ${solution.title}`}
          style={{
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition:
              'transform 220ms ease-out, box-shadow 260ms ease-out, border-color 260ms ease-out',
          }}
          className={`dark-surface relative block aspect-[16/10] w-full rounded-3xl overflow-hidden text-left group focus-visible:ring-2 focus-visible:ring-sky-400 ${
            cardFocused ? 'water-card-active' : 'water-card'
          }`}
        >
          <span
            aria-hidden="true"
            style={{
              background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(125,211,252,0.22), transparent 60%)`,
              opacity: glare.active ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          />
          <img
            src={image}
            alt={solution.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#060b12]/70 via-[#060b12]/20 to-sky-300/10" />

          {/* Interactive bottom caption revealed on hover or click */}
          <div
            className={`absolute inset-x-0 bottom-0 p-5 md:p-6 z-10 flex items-end justify-between gap-4 transition-all duration-300 ${
              cardFocused ? 'opacity-100 translate-y-0' : 'opacity-90 group-hover:opacity-100 group-hover:translate-y-0'
            }`}
          >
            <div className="min-w-0">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-sky-200">
                {cardFocused ? 'Scope Highlighted' : 'Explore Solution'}
              </p>
              <p className="font-heading text-lg md:text-xl font-bold text-[#f0f9ff] truncate">
                {solution.title}
              </p>
            </div>
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                cardFocused
                  ? 'bg-sky-400 text-[#06121e]'
                  : 'bg-[#061322]/75 border border-sky-200/25 text-sky-100 group-hover:bg-sky-400 group-hover:text-[#06121e]'
              }`}
              aria-hidden="true"
            >
              <ChevronRight className={`w-4 h-4 transition-transform ${cardFocused ? 'rotate-90' : 'group-hover:translate-x-0.5'}`} />
            </span>
          </div>
        </button>
      </div>

      {/* Spacious editorial copy + hover-interactive checkpoints */}
      <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
        <h3 className="font-heading text-2xl md:text-4xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.025em]">
          {solution.title}
        </h3>
        <p className="text-base font-medium water-ink-soft text-[#a8c7de] leading-relaxed max-w-xl">
          {solution.description}
        </p>

        <ul className="space-y-2 pt-2">
          {solution.benefits.map((benefit) => {
            const isHighlighted = activeBenefit === benefit || cardFocused;
            return (
              <li
                key={benefit}
                onMouseEnter={() => setActiveBenefit(benefit)}
                onMouseLeave={() => setActiveBenefit(null)}
              >
                <button
                  type="button"
                  onFocus={() => setActiveBenefit(benefit)}
                  onBlur={() => setActiveBenefit(null)}
                  onClick={() => setActiveBenefit((prev) => (prev === benefit ? null : benefit))}
                  aria-expanded={isHighlighted}
                  className={`w-full max-w-md px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                    isHighlighted
                      ? 'bg-sky-400/10 translate-x-1.5'
                      : 'hover:bg-sky-400/5'
                  }`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isHighlighted
                            ? 'droplet-badge scale-110'
                            : 'bg-sky-400/10 text-cyan-300'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm md:text-base font-semibold water-ink-light text-[#eaf4ff]">
                        {benefit}
                      </span>
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 text-sky-300 shrink-0 transition-transform duration-200 ${
                        isHighlighted ? 'rotate-90 opacity-100' : 'opacity-40'
                      }`}
                      aria-hidden="true"
                    />
                  </span>

                  <AnimatePresence initial={false}>
                    {activeBenefit === benefit && (
                      <motion.span
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="block overflow-hidden pl-8 pt-1.5 text-xs md:text-sm font-medium water-ink-soft text-[#a8c7de]"
                      >
                        Configured, tested, and monitored inside your {solution.title.toLowerCase()} rollout.
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.article>
  );
}

export default function IndustryContent({ slug }: { slug: IndustrySlug }) {
  const industry = industries[slug];

  if (!industry) {
    notFound();
  }

  const heroImage = INDUSTRY_HERO_IMAGES[slug];

  return (
    <div className="min-h-screen water-ink-light text-[#eaf4ff]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(56,189,248,0.14), transparent 70%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <Link
            href="/#impact"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-sky-300/75 hover:text-sky-200 transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.26em] uppercase text-sky-300/80 mb-4">
                Industry Solutions
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] mb-6 leading-[1.06]">
                {industry.title}
              </h1>
              <p className="text-base md:text-xl font-medium water-ink-soft text-[#a8c7de] max-w-2xl leading-relaxed">
                {industry.hero}
              </p>
            </motion.div>

            {heroImage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
                className="lg:col-span-6"
              >
                <div className="water-card relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-[0_28px_60px_-20px_rgba(2,132,199,0.45)]">
                  <img
                    src={heroImage}
                    alt={`${industry.title} automation`}
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#060b12]/60 via-transparent to-sky-300/10" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Spacious Alternating Interactive Editorial Solution Rows */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-[0.26em] text-sky-300/80 mb-14">
            Solutions
          </h2>

          <div className="space-y-20 md:space-y-24">
            {industry.solutions.map((solution, idx) => (
              <SolutionRow
                key={solution.title}
                solution={solution}
                image={getSolutionImage(slug, solution.title, idx)}
                reversed={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-[-0.03em] mb-8 leading-tight">
            Ready to streamline your{' '}
            <span className="liquid-text">{industry.title}</span> operations?
          </h2>
          <Button
            asChild
            size="lg"
            className="droplet-btn rounded-full font-bold px-9 h-12 text-xs tracking-[0.14em] uppercase"
          >
            <Link href="/#footer">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
