'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TechIcon } from '@/components/ui-custom/TechIcon';

type Slide =
  | { id: string; kind: 'video'; title: string; subtitle: string; src: string }
  | { id: string; kind: 'canvas'; title: string; subtitle: string };

const HERO_SLIDES: Slide[] = [
  {
    id: 'n8n',
    kind: 'video',
    title: 'Event-Driven n8n Orchestration',
    subtitle: 'Live multi-branch AI agent workflow',
    src: '/assets/my-n8n.mp4',
  },
  {
    id: 'make',
    kind: 'video',
    title: 'Make Scenario Automation',
    subtitle: 'Cross-platform data sync & routing',
    src: '/assets/make.mp4',
  },
  {
    id: 'canvas',
    kind: 'canvas',
    title: 'AI Operations Pipeline',
    subtitle: 'Webhook intake to structured storage',
  },
];

const HERO_BRANDS = ['n8n', 'Make', 'Zapier', 'Next.js', 'PostgreSQL', 'Claude'];

function LiveWorkflowCanvas() {
  return (
    <div className="relative w-full h-full bg-[#07111c] p-6 sm:p-8 flex flex-col justify-center overflow-hidden">
      {/* Subtle architectural dot field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(125,211,252,0.45) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Animated SVG connecting flow paths */}
      <svg
        viewBox="0 0 560 220"
        fill="none"
        className="relative z-10 w-full h-auto"
        aria-hidden="true"
      >
        <path
          d="M95 110 C150 110, 165 60, 225 60"
          stroke="rgba(56,189,248,0.3)"
          strokeWidth="2"
        />
        <path
          d="M95 110 C150 110, 165 160, 225 160"
          stroke="rgba(34,211,238,0.3)"
          strokeWidth="2"
        />
        <path
          d="M325 60 C375 60, 390 110, 445 110"
          stroke="rgba(56,189,248,0.3)"
          strokeWidth="2"
        />
        <path
          d="M325 160 C375 160, 390 110, 445 110"
          stroke="rgba(34,211,238,0.3)"
          strokeWidth="2"
        />

        {/* Animated travelling water-light dashes */}
        <motion.path
          d="M95 110 C150 110, 165 60, 225 60"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeDasharray="16 140"
          animate={{ strokeDashoffset: [156, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M95 110 C150 110, 165 160, 225 160"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeDasharray="16 140"
          animate={{ strokeDashoffset: [156, 0] }}
          transition={{ duration: 2.2, delay: 0.4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M325 60 C375 60, 390 110, 445 110"
          stroke="#67e8f9"
          strokeWidth="2.5"
          strokeDasharray="16 140"
          animate={{ strokeDashoffset: [156, 0] }}
          transition={{ duration: 2.2, delay: 0.8, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M325 160 C375 160, 390 110, 445 110"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeDasharray="16 140"
          animate={{ strokeDashoffset: [156, 0] }}
          transition={{ duration: 2.2, delay: 1.2, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Real Brand Nodes Positioned Over Flow */}
      <div className="absolute inset-0 z-20 flex items-center justify-between px-6 sm:px-10">
        {/* Input Node */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0c1d30] border border-sky-300/30 shadow-[0_12px_28px_-8px_rgba(2,132,199,0.5)] flex items-center justify-center">
            <TechIcon name="n8n" className="w-7 h-7 sm:w-8 sm:h-8" branded />
          </div>
          <span className="text-[11px] font-mono text-sky-200/80">n8n Trigger</span>
        </div>

        {/* Middle AI Processing Nodes */}
        <div className="flex flex-col gap-10 sm:gap-14">
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0c1d30] border border-sky-300/20 shadow-[0_12px_28px_-8px_rgba(2,132,199,0.4)] flex items-center justify-center">
              <TechIcon name="Claude" className="w-6 h-6 sm:w-7 sm:h-7" branded />
            </div>
            <span className="text-[10px] font-mono text-sky-200/70">Claude</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0c1d30] border border-cyan-300/20 shadow-[0_12px_28px_-8px_rgba(34,211,238,0.35)] flex items-center justify-center">
              <TechIcon name="OpenAI" className="w-6 h-6 sm:w-7 sm:h-7" branded />
            </div>
            <span className="text-[10px] font-mono text-sky-200/70">OpenAI</span>
          </div>
        </div>

        {/* Output Database Node */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0c1d30] border border-sky-300/30 shadow-[0_12px_28px_-8px_rgba(2,132,199,0.5)] flex items-center justify-center">
            <TechIcon name="PostgreSQL" className="w-7 h-7 sm:w-8 sm:h-8" branded />
          </div>
          <span className="text-[11px] font-mono text-sky-200/80">PostgreSQL</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden pt-28 pb-20"
    >
      {/* Layered aquatic caustic atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 74% 48%, rgba(56,189,248,0.16), transparent 68%), radial-gradient(ellipse 45% 40% at 15% 22%, rgba(34,211,238,0.1), transparent 65%)',
        }}
      />

      {/* Sculptural subtle water-flow curve behind hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 600"
        fill="none"
        className="absolute inset-x-0 bottom-0 w-full h-auto opacity-20 pointer-events-none"
      >
        <path
          d="M-60 440 C260 320, 560 540, 880 390 C1180 250, 1340 360, 1520 300"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1.5"
        />
        <path
          d="M-60 490 C300 370, 620 580, 960 430 C1240 300, 1380 410, 1520 350"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <defs>
          <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="0.35" stopColor="#38bdf8" />
            <stop offset="0.7" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, CTAs & Real Logo Bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-sky-300/80 mb-5">
              Tebita Tech
            </p>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] leading-[1.08] water-ink-light text-[#eaf4ff] mb-6">
              Fluid Systems &amp;{' '}
              <span className="liquid-text">Intelligent Automation</span>
            </h1>

            <p className="text-base sm:text-lg font-normal water-ink-soft text-[#a8c7de] max-w-lg mx-auto lg:mx-0 leading-relaxed mb-9">
              Web and mobile apps, automation bots, AI systems, and custom MCP integrations built for real day-to-day work.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Button
                asChild
                size="lg"
                className="droplet-btn w-full sm:w-auto rounded-full font-medium text-sm px-7 h-11"
              >
                <Link href="/#portfolio">
                  View Projects
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-full border border-sky-300/20 bg-transparent water-ink-light text-[#e0f2fe] hover:bg-sky-400/10 hover:border-sky-300/40 font-medium text-sm px-7 h-11"
              >
                <Link href="/#footer">Contact Us</Link>
              </Button>
            </div>

            {/* Real colorized platform logos only (tooltip shows name) */}
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6">
              {HERO_BRANDS.map((brand) => (
                <div
                  key={brand}
                  title={brand}
                  aria-label={brand}
                  className="opacity-85 hover:opacity-100 hover:-translate-y-0.5 transition-all cursor-default"
                >
                  <TechIcon name={brand} className="w-6 h-6" branded />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: 3D Depth-Layered Stacked Showcase Deck */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7 w-full perspective-1200"
          >
            <div className="relative pt-4 pb-6 pr-3 sm:pr-6">
              {/* Back depth layer cards */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-x-6 top-0 bottom-10 rounded-2xl bg-gradient-to-br from-sky-500/20 to-cyan-500/5 border border-sky-300/10 rotate-[2.2deg] translate-x-2"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-x-3 top-2 bottom-8 rounded-2xl bg-[#091829]/80 border border-sky-300/20 rotate-[1deg] translate-x-1"
              />

              {/* Active foreground showcase card */}
              <div className="water-card relative rounded-2xl overflow-hidden shadow-[0_32px_70px_-20px_rgba(2,132,199,0.5)]">
                <div className="relative aspect-video w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.42, ease: 'easeInOut' }}
                      className="absolute inset-0"
                    >
                      {current.kind === 'video' ? (
                        <video
                          playsInline
                          autoPlay
                          muted
                          loop
                          preload="metadata"
                          className="w-full h-full object-cover object-center"
                        >
                          <source src={current.src} type="video/mp4" />
                        </video>
                      ) : (
                        <LiveWorkflowCanvas />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Clean footer bar with slide bars (zero numeric counter) */}
                <div className="px-5 py-3.5 flex items-center justify-between gap-4 bg-[#07111d]/80">
                  <div className="min-w-0">
                    <p className="text-sm font-medium water-ink-light text-[#eaf4ff] truncate">
                      {current.title}
                    </p>
                    <p className="text-xs font-mono water-ink-muted text-[#7aa3bf] truncate">
                      {current.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden sm:flex items-center gap-1.5 mr-2">
                      {HERO_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Show slide ${s.title}`}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === activeSlide
                              ? 'droplet-badge w-6'
                              : 'w-2 bg-sky-300/30 hover:bg-sky-300/50'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide(
                          (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                        )
                      }
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-sky-300/20 text-sky-200 hover:bg-sky-400/10 hover:border-sky-300/40 transition-colors"
                      aria-label="Previous workflow preview"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center border border-sky-300/20 text-sky-200 hover:bg-sky-400/10 hover:border-sky-300/40 transition-colors"
                      aria-label="Next workflow preview"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
