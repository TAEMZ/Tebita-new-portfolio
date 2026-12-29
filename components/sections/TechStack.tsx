'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TechIcon } from '@/components/ui-custom/TechIcon';

const FALLBACK_CATEGORIES = [
  {
    id: 'Automation',
    title: 'Automation',
    description: 'Orchestrating data pipelines, scrapers, bots, webhooks, and reliable background workflows.',
    items: [
      { name: 'n8n', desc: 'Workflow Automation' },
      { name: 'Make.com', desc: 'Visual Scenarios' },
      { name: 'Zapier', desc: 'SaaS Connectors' },
      { name: 'Apify', desc: 'Web Scraping & Actors' },
      { name: 'Telegram Bot', desc: 'Bot Workflows & Alerts' },
      { name: 'Webhooks', desc: 'Real-Time Events' },
      { name: 'API Integration', desc: 'Custom Endpoints' },
    ],
  },
  {
    id: 'Frontend',
    title: 'Frontend',
    description: 'Fast, accessible interfaces built for desktop and mobile workflows.',
    items: [
      { name: 'React', desc: 'UI Architecture' },
      { name: 'Next.js', desc: 'Full-Stack Framework' },
      { name: 'TypeScript', desc: 'Type Safety' },
      { name: 'Tailwind CSS', desc: 'Design System' },
      { name: 'Framer Motion', desc: 'Interface Motion' },
    ],
  },
  {
    id: 'Mobile',
    title: 'Mobile',
    description: 'Cross-platform and native Android applications wired cleanly to your APIs.',
    items: [
      { name: 'Flutter', desc: 'Cross-Platform Apps' },
      { name: 'Kotlin', desc: 'Native Android' },
    ],
  },
  {
    id: 'Backend',
    title: 'Backend & Databases',
    description: 'Structured storage, APIs, and dependable cloud infrastructure.',
    items: [
      { name: 'PostgreSQL', desc: 'Relational Database' },
      { name: 'MongoDB', desc: 'Document Database' },
      { name: 'Supabase', desc: 'Managed Backend' },
      { name: 'Node.js', desc: 'Runtime Environment' },
      { name: 'Redis', desc: 'Low-Latency Cache' },
    ],
  },
  {
    id: 'AI',
    title: 'AI & ML',
    description: 'Applied language models, retrieval pipelines, and intelligent routing.',
    items: [
      { name: 'OpenAI', desc: 'LLM Integration' },
      { name: 'Claude', desc: 'Reasoning & Agents' },
      { name: 'Gemini', desc: 'Multimodal Models' },
      { name: 'Groq', desc: 'Low-Latency Inference' },
      { name: 'LangChain', desc: 'Agent Orchestration' },
    ],
  },
];

/** Open, card-free floating logo item */
function TechLogoItem({
  name,
  desc,
  compact = false,
}: {
  name: string;
  desc?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`group flex items-center gap-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${
        compact ? 'shrink-0 py-2' : 'py-2'
      }`}
    >
      <TechIcon
        name={name}
        className={`${
          compact ? 'w-8 h-8' : 'w-9 h-9'
        } shrink-0 transition-transform duration-200 group-hover:scale-110`}
        branded
      />
      <div className="min-w-0">
        <div className="font-heading text-base font-bold water-ink-light text-[#eaf4ff] whitespace-nowrap leading-tight">
          {name}
        </div>
        {desc && (
          <div className="text-xs font-medium water-ink-muted text-[#8cb2cc] mt-0.5 whitespace-nowrap">
            {desc}
          </div>
        )}
      </div>
    </div>
  );
}

/** Repeat items cleanly until each half exceeds ultrawide viewport width */
function fillRow<T>(items: T[], minCount = 12): T[] {
  if (items.length === 0) return [];
  const out: T[] = [];
  while (out.length < minCount) {
    out.push(...items);
  }
  return out;
}

export default function TechStack({
  initialTechCategories,
}: {
  initialTechCategories?: any[];
}) {
  const categories =
    initialTechCategories && initialTechCategories.length > 0
      ? initialTechCategories.map((cat) => ({
          id: String(cat.id || cat.title),
          title: cat.title,
          description: cat.description,
          items: cat.items || [],
        }))
      : FALLBACK_CATEGORIES;

  const [activeId, setActiveId] = useState<string>('ALL');

  const allItems = categories.flatMap((cat) =>
    (cat.items || []).map((item: any) => ({
      name: item.name,
      desc: item.desc,
    }))
  );

  const midpoint = Math.ceil(allItems.length / 2);
  const rowOne = fillRow(allItems.slice(0, midpoint), 12);
  const rowTwo = fillRow(allItems.slice(midpoint), 12);

  const current = categories.find((c) => c.id === activeId);

  return (
    <section
      id="techstack"
      className="relative py-24 md:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 50%, rgba(34,211,238,0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.26em] uppercase text-sky-300/80 mb-3">
              Platform Stack
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.03em]">
              Technology
            </h2>
            <p className="mt-3 text-base md:text-lg font-medium water-ink-soft text-[#a8c7de] max-w-xl">
              Production platforms we connect and build on every day.
            </p>
          </div>

          {/* Clean underlined category tabs (All selected by default, zero pause buttons) */}
          <div
            role="tablist"
            aria-label="Technology categories"
            className="flex flex-wrap items-center gap-6"
          >
            {[{ id: 'ALL', title: 'All' }, ...categories].map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`relative pb-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'water-ink-light text-[#eaf4ff]'
                      : 'water-ink-muted text-[#7aa3bf] hover:text-[#eaf4ff]'
                  }`}
                >
                  {cat.title}
                  {isActive && (
                    <motion.span
                      layoutId="techTabUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-sky-400 to-cyan-300"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeId === 'ALL' ? (
          <motion.div
            key="all-moving-logos"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 w-full space-y-10 marquee-container marquee-mask overflow-hidden py-3"
          >
            {/* Row 1: Two pixel-identical groups so -50% wraps seamlessly with zero cutoff */}
            <div className="marquee-track-left">
              <div className="flex shrink-0 items-center gap-14 pr-14">
                {rowOne.map((item, idx) => (
                  <TechLogoItem
                    key={`r1a-${idx}`}
                    name={item.name}
                    desc={item.desc}
                    compact
                  />
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-14 pr-14" aria-hidden="true">
                {rowOne.map((item, idx) => (
                  <TechLogoItem
                    key={`r1b-${idx}`}
                    name={item.name}
                    desc={item.desc}
                    compact
                  />
                ))}
              </div>
            </div>

            {/* Row 2: Counter-flowing identical halves */}
            <div className="marquee-track-right">
              <div className="flex shrink-0 items-center gap-14 pr-14">
                {rowTwo.map((item, idx) => (
                  <TechLogoItem
                    key={`r2a-${idx}`}
                    name={item.name}
                    desc={item.desc}
                    compact
                  />
                ))}
              </div>
              <div className="flex shrink-0 items-center gap-14 pr-14" aria-hidden="true">
                {rowTwo.map((item, idx) => (
                  <TechLogoItem
                    key={`r2b-${idx}`}
                    name={item.name}
                    desc={item.desc}
                    compact
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          current && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative z-10 max-w-7xl mx-auto px-6 md:px-10"
            >
              <p className="text-base font-medium water-ink-soft text-[#9ec5de] mb-10 max-w-2xl">
                {current.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10">
                {current.items.map((item: any, idx: number) => (
                  <motion.div
                    key={`${item.name}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.24 }}
                  >
                    <TechLogoItem name={item.name} desc={item.desc} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </section>
  );
}
