'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
} from 'lucide-react';
import { getProjectStack, type ProjectRecord } from '@/lib/projects-data';
import { TechIcon } from '@/components/ui-custom/TechIcon';

export default function ProjectDetailContent({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectRecord;
  prevProject?: ProjectRecord | null;
  nextProject?: ProjectRecord | null;
}) {
  const stack = getProjectStack(project.tech);
  const [activeDeliverable, setActiveDeliverable] = useState<number | null>(null);

  return (
    <div className="min-h-screen water-ink-light text-[#eaf4ff]">
      {/* Asymmetric Split Editorial Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 px-6 md:px-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 48% at 72% 35%, rgba(2,132,199,0.18), transparent 70%)',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.22em] text-sky-300/80 hover:text-sky-200 transition-colors mb-12"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Crisp Title, Lead Summary & Droplet CTA */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-sky-300/90">
                {project.client && (
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
                    {project.client}
                  </span>
                )}
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-400" aria-hidden="true" />
                  {project.timeline}
                </span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.035em] leading-[1.04]">
                {project.title}
              </h1>

              <p className="text-lg md:text-xl font-medium water-ink-soft text-[#b8d4e8] leading-relaxed max-w-xl">
                {project.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/#footer"
                  className="droplet-btn inline-flex items-center justify-center gap-2.5 rounded-full font-bold px-8 h-12 text-xs tracking-[0.14em] uppercase"
                >
                  Discuss a Similar Project
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                {stack.length > 0 && (
                  <div className="flex items-center gap-4">
                    {stack.map((name) => (
                      <div
                        key={name}
                        title={name}
                        aria-label={name}
                        className="water-sink-logo opacity-95"
                      >
                        <TechIcon name={name} className="w-6 h-6" branded />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right: Floating High-Res Showcase Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[16/11] w-full rounded-3xl overflow-hidden shadow-[0_32px_70px_-22px_rgba(2,132,199,0.5)] border border-sky-200/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#060b12]/30 via-transparent to-sky-200/10"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Open Borderless Outcome & Metrics Band */}
      <section className="py-16 px-6 md:px-10 border-y border-sky-300/20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-lg">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80 mb-2">
              Measured Outcome
            </p>
            <p className="font-heading text-2xl md:text-3xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.02em] leading-snug">
              {project.outcome}
            </p>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-3 gap-8 sm:gap-14">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-heading text-3xl sm:text-4xl font-semibold liquid-text leading-none">
                    {m.value}
                  </p>
                  <p className="mt-2 text-xs font-mono font-semibold uppercase tracking-[0.14em] water-ink-muted text-[#8cb2cc]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Narrative: Challenge & Solution */}
      <section className="py-20 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-20">
          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              The Problem
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.025em]">
              Challenge
            </h2>
            <p className="text-base md:text-lg font-medium water-ink-soft text-[#a8c7de] leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              How We Built It
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.025em]">
              Solution
            </h2>
            <p className="text-base md:text-lg font-medium water-ink-soft text-[#a8c7de] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      {/* Open Interactive Deliverables + Platforms Used */}
      <section className="py-12 md:py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80 mb-2">
                Scope Shipped
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.025em]">
                Key Deliverables
              </h2>
            </div>

            <ul className="divide-y divide-sky-300/20">
              {project.deliverables.map((item, idx) => {
                const active = activeDeliverable === idx;
                return (
                  <li
                    key={item}
                    onMouseEnter={() => setActiveDeliverable(idx)}
                    onMouseLeave={() => setActiveDeliverable(null)}
                  >
                    <button
                      type="button"
                      onFocus={() => setActiveDeliverable(idx)}
                      onBlur={() => setActiveDeliverable(null)}
                      onClick={() => setActiveDeliverable(active ? null : idx)}
                      className={`w-full py-5 px-3 flex items-center gap-4 text-left transition-all duration-200 ${
                        active ? 'translate-x-2' : ''
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          active ? 'droplet-badge scale-110' : 'bg-sky-400/10 text-cyan-300'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={2.75} />
                      </span>
                      <span className="text-base md:text-lg font-semibold water-ink-light text-[#eaf4ff] leading-snug">
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {stack.length > 0 && (
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80 mb-2">
                  Architecture Stack
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.025em]">
                  Platforms Used
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-x-9 gap-y-7 pt-2">
                {stack.map((name) => (
                  <div
                    key={name}
                    title={name}
                    className="flex items-center gap-3.5 group"
                  >
                    <span className="water-sink-logo-group shrink-0">
                      <TechIcon
                        name={name}
                        className="w-9 h-9"
                        branded
                      />
                    </span>
                    <span className="font-heading text-lg font-bold water-ink-light text-[#eaf4ff]">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Visual Previous / Next Project Teasers */}
      {(prevProject || nextProject) && (
        <section className="pt-20 pb-24 px-6 md:px-10">
          <div className="max-w-7xl mx-auto space-y-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-sky-300/80">
              Continue Exploring
            </p>

            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="dark-surface group relative aspect-[16/9] rounded-3xl overflow-hidden shadow-[0_24px_55px_-22px_rgba(2,132,199,0.4)] border border-sky-200/20"
                >
                  <img
                    src={prevProject.image}
                    alt={prevProject.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050d17] via-[#071525]/60 to-[#071525]/20"
                  />
                  <div className="relative z-10 h-full p-7 flex flex-col justify-end">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-sky-300 mb-2">
                      <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                      Previous Project
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl font-semibold text-[#f0f9ff] tracking-[-0.025em]">
                      {prevProject.title}
                    </h3>
                    {prevProject.client && (
                      <p className="text-sm font-medium text-[#cfe8fa] mt-1">
                        {prevProject.client}
                      </p>
                    )}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="dark-surface group relative aspect-[16/9] rounded-3xl overflow-hidden shadow-[0_24px_55px_-22px_rgba(2,132,199,0.4)] border border-sky-200/20"
                >
                  <img
                    src={nextProject.image}
                    alt={nextProject.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050d17] via-[#071525]/60 to-[#071525]/20"
                  />
                  <div className="relative z-10 h-full p-7 flex flex-col justify-end items-end text-right">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-sky-300 mb-2">
                      Next Project
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl font-semibold text-[#f0f9ff] tracking-[-0.025em]">
                      {nextProject.title}
                    </h3>
                    {nextProject.client && (
                      <p className="text-sm font-medium text-[#cfe8fa] mt-1">
                        {nextProject.client}
                      </p>
                    )}
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
