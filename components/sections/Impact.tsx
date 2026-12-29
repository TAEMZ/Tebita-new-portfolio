'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { TechIcon } from '@/components/ui-custom/TechIcon';
import AIIntegrationVisual from '@/components/ui-custom/AIIntegrationVisual';

export interface Service {
  number: string;
  title: string;
  description: string;
  image?: any;
  tags?: { tag?: string | null }[] | null;
}

const SERVICE_IMAGES = {
  automation: '/assets/image.png',
  ai: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200',
  web: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200',
  mobile: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1200',
  default: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const FALLBACK_SERVICES = [
  {
    number: '01',
    title: 'Workflow Automation',
    description:
      'We connect your internal tools and replace repetitive manual handoffs with dependable multi-step automations across n8n, Zapier, Make.com, Apify, Telegram Bots, and custom APIs.',
    image: SERVICE_IMAGES.automation,
    tags: ['n8n', 'Zapier', 'Make.com', 'Apify', 'Telegram Bot', 'Webhooks'],
  },
  {
    number: '02',
    title: 'AI Integration',
    description:
      'Practical language models integrated directly into daily operations, including automated triage, structured document extraction, and grounded internal assistants.',
    image: SERVICE_IMAGES.ai,
    tags: ['OpenAI', 'Claude', 'Gemini', 'Groq'],
  },
  {
    number: '03',
    title: 'Web Development',
    description:
      'Custom web applications engineered with React, Next.js, TypeScript, and PostgreSQL. Client portals, dashboards, and admin consoles built to last.',
    image: SERVICE_IMAGES.web,
    tags: ['React', 'Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    number: '04',
    title: 'Mobile Development',
    description:
      'Cross-platform Flutter apps and native Kotlin Android applications connected cleanly to your backend APIs, authentication, and push notifications.',
    image: SERVICE_IMAGES.mobile,
    tags: ['Flutter', 'Kotlin'],
  },
];

interface HighlightItem {
  label: string;
  detail: string;
}

/** Match strictly on title so words like "workflows" inside Web Development description never misroute */
function getServiceProfile(title: string) {
  const t = title.toLowerCase();
  if (/\bai\b|llm|intelligence|agent|ml/.test(t)) {
    return {
      isAI: true,
      image: SERVICE_IMAGES.ai,
      highlights: [
        {
          label: 'Document parsing & structured extraction',
          detail: 'Convert invoices, PDFs, and emails into clean JSON records validated before entering your database.',
        },
        {
          label: 'Support triage, drafting & smart routing',
          detail: 'Classify incoming requests automatically, prepare accurate drafts, and escalate urgent threads to the right owner.',
        },
        {
          label: 'Grounded internal assistants',
          detail: 'Query company docs, SOPs, and databases safely with clear source citations and human review paths.',
        },
      ] as HighlightItem[],
    };
  }
  if (/web|app|dev|site|portal|frontend|full/.test(t)) {
    return {
      image: SERVICE_IMAGES.web,
      highlights: [
        {
          label: 'Responsive frontend architecture',
          detail: 'Fast, accessible Next.js and React interfaces built with clean design tokens for desktop and mobile.',
        },
        {
          label: 'Authenticated portals & CMS consoles',
          detail: 'Role-based admin dashboards and client portals wired directly to PostgreSQL and real-time APIs.',
        },
        {
          label: 'Performance & cloud deployment',
          detail: 'Optimized bundles, edge caching, and automated CI/CD pipelines configured for zero-downtime releases.',
        },
      ] as HighlightItem[],
    };
  }
  if (/mobile|flutter|kotlin|android|ios/.test(t)) {
    return {
      image: SERVICE_IMAGES.mobile,
      highlights: [
        {
          label: 'Cross-platform Flutter apps',
          detail: 'Ship responsive iOS and Android experiences from a single clean Dart codebase with fluid native motion.',
        },
        {
          label: 'Native Kotlin & Android engineering',
          detail: 'Build reliable Android applications with modern architecture, offline storage, and background sync.',
        },
        {
          label: 'API, auth & push notification wiring',
          detail: 'Connect mobile clients directly to REST/GraphQL APIs, secure sessions, FCM alerts, and store releases.',
        },
      ] as HighlightItem[],
    };
  }
  if (/auto|workflow|n8n|zapier|make/.test(t)) {
    return {
      image: SERVICE_IMAGES.automation,
      highlights: [
        {
          label: 'Multi-step triggers & webhook routing',
          detail: 'Connect CRM, billing, email, and spreadsheets with real-time event listeners that run without manual follow-up.',
        },
        {
          label: 'Social media management & interaction automation',
          detail: 'Automate scheduled posting, cross-platform publishing, comment and DM routing, and engagement tracking across channels.',
        },
        {
          label: 'Error monitoring, retries & audit logs',
          detail: 'Automatic retry policies and failure alerts ensure silent workflow drops never cost you data or customers.',
        },
        {
          label: 'Custom API connectors & Telegram bots',
          detail: 'Bridge legacy tools, Apify scrapers, and Telegram bots cleanly even when native integrations do not exist.',
        },
      ] as HighlightItem[],
    };
  }
  return {
    image: SERVICE_IMAGES.default,
    highlights: [
      {
        label: 'Discovery & solution architecture',
        detail: 'Map bottlenecks, data ownership, and clear acceptance criteria before writing production code.',
      },
      {
        label: 'Clean implementation & testing',
        detail: 'Build maintainable systems verified end-to-end across staging and live environments.',
      },
      {
        label: 'Ongoing iteration & support',
        detail: 'Refine workflows and scale infrastructure smoothly as your team and volume grow.',
      },
    ] as HighlightItem[],
  };
}

export default function Impact({ initialServices }: { initialServices?: any[] }) {
  const services =
    initialServices && initialServices.length > 0
      ? initialServices.map((s) => {
          const profile = getServiceProfile(s.title || '');
          // Ensure each service displays a distinct, relevant image (never duplicate demo image)
          return {
            number: s.number,
            title: s.title,
            description: s.description,
            isAI: Boolean((profile as any).isAI),
            image: profile.image,
            highlights: profile.highlights,
            tags: s.tags?.map((t: any) => t.tag).filter(Boolean) || [],
          };
        })
      : FALLBACK_SERVICES.map((s) => {
          const profile = getServiceProfile(s.title);
          return {
            ...s,
            isAI: Boolean((profile as any).isAI),
            highlights: profile.highlights,
          };
        });

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [openHighlight, setOpenHighlight] = useState<number | null>(0);
  const current = services[activeIndex] || services[0];

  const handleSelectService = (idx: number) => {
    setActiveIndex(idx);
    setOpenHighlight(0);
  };

  return (
    <section
      id="impact"
      className="relative py-24 md:py-28 px-6 md:px-10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 40% at 82% 40%, rgba(14,165,233,0.1), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-14">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-sky-300/80 mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl md:text-5xl font-bold water-ink-light text-[#eaf4ff] tracking-tight">
            Services
          </h2>
          <p className="mt-3 text-sm md:text-base water-ink-soft text-[#a8c7de] max-w-2xl">
            Web and mobile development, bots, AI workflows, and MCP integrations connected directly to your tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Clean selector with verified Light & Dark contrast */}
          <div
            role="tablist"
            aria-label="Services"
            className="lg:col-span-4 space-y-2"
          >
            {services.map((service, index) => {
              const isActive = index === activeIndex;
              const anchorId =
                index === 0
                  ? 'service-automation'
                  : index === 1
                  ? 'service-ai'
                  : index === 2
                  ? 'service-web'
                  : undefined;

              return (
                <button
                  key={`${service.title}-${index}`}
                  id={anchorId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectService(index)}
                  className={`w-full py-4 px-5 rounded-xl flex items-center justify-between gap-4 text-left group transition-all ${
                    isActive
                      ? 'service-tab-active bg-sky-400/10 text-[#eaf4ff] font-semibold'
                      : 'service-tab-idle bg-transparent text-[#9ec5de] hover:bg-sky-400/5 hover:text-[#eaf4ff]'
                  }`}
                >
                  <h3 className="text-base sm:text-lg md:text-xl tracking-tight truncate">
                    {service.title}
                  </h3>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-cyan-300 opacity-100'
                        : 'text-sky-300/30 opacity-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Spotlight preview with distinct photo, interactive checks & logo-only stack */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.title}-${activeIndex}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="space-y-6"
              >
                {current.isAI ? (
                  <AIIntegrationVisual />
                ) : (
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-[0_24px_55px_-22px_rgba(2,132,199,0.45)] border border-sky-200/20">
                    <img
                      src={current.image}
                      alt={current.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b12]/60 via-transparent to-sky-300/5" />
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-semibold water-ink-light text-[#eaf4ff] tracking-tight mb-3">
                      {current.title}
                    </h3>
                    <p className="text-sm md:text-base water-ink-soft text-[#b8d4e8] leading-relaxed max-w-2xl">
                      {current.description}
                    </p>
                  </div>

                  {/* Interactive Check Mark Rows */}
                  <div className="space-y-2 max-w-2xl">
                    {current.highlights.map((item, hIdx) => {
                      const isExpanded = openHighlight === hIdx;
                      return (
                        <div
                          key={item.label}
                          className={`rounded-xl transition-colors ${
                            isExpanded ? 'bg-sky-400/10' : 'hover:bg-sky-400/5'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenHighlight(isExpanded ? null : hIdx)}
                            aria-expanded={isExpanded}
                            className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                                  isExpanded
                                    ? 'droplet-badge'
                                    : 'bg-sky-400/10 text-cyan-300'
                                }`}
                                aria-hidden="true"
                              >
                                <Check className="w-3 h-3" strokeWidth={2.5} />
                              </span>
                              <span className="text-sm font-medium water-ink-light text-[#eaf4ff]">
                                {item.label}
                              </span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-sky-300/70 shrink-0 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <p className="px-12 pb-3.5 text-xs md:text-sm water-ink-soft text-[#a8c7de] leading-relaxed">
                                  {item.detail}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>

                  {/* Colorized brand SVG logos only (hover tooltip shows name) */}
                  {current.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      {current.tags.map((tag: string) => (
                        <div
                          key={tag}
                          title={tag}
                          aria-label={tag}
                          className="opacity-90 hover:opacity-100 hover:-translate-y-0.5 transition-all cursor-default"
                        >
                          <TechIcon name={tag} className="w-6 h-6" branded />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
