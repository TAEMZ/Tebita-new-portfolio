'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import { TechIcon } from '@/components/ui-custom/TechIcon';
import {
  FALLBACK_PROJECTS,
  getProjectStack,
  normalizeProject,
  type ProjectRecord,
} from '@/lib/projects-data';

function getBentoSpan(index: number, total: number): string {
  if (total === 1) return 'lg:col-span-12';
  if (total === 2) return 'lg:col-span-6';
  if (total === 3) return index === 0 ? 'lg:col-span-12' : 'lg:col-span-6';
  const cycle = index % 4;
  return cycle === 0 || cycle === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
}

function BentoProjectCard({
  project,
  spanClass,
  featured,
}: {
  project: ProjectRecord;
  spanClass: string;
  featured: boolean;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const stackItems = getProjectStack(project.tech);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(yPct - 0.5) * 3.5,
      rotateY: (xPct - 0.5) * 3.5,
    });
    setGlare({ x: xPct * 100, y: yPct * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className={`${spanClass} perspective-1200`}>
      <Link
        href={`/projects/${project.slug}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition:
            'transform 220ms ease-out, box-shadow 260ms ease-out, border-color 260ms ease-out',
        }}
        className={`water-card dark-surface group relative w-full text-left rounded-3xl overflow-hidden flex flex-col focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b12] ${
          featured ? 'min-h-[380px] md:min-h-[420px]' : 'min-h-[360px] md:min-h-[420px]'
        }`}
        aria-label={`Open case study page for ${project.title}`}
      >
        {/* Interactive aquatic specular sheen following cursor */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(125,211,252,0.18), transparent 60%)`,
            opacity: glare.active ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        />

        {/* Full-bleed responsive photo with dark-to-transparent scrim for crisp contrast */}
        <div className="relative flex-1 flex flex-col w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050d17] via-[#071525]/70 to-[#071525]/20"
          />

          {/* Top bar: client sector & clickable indicator */}
          <div className="relative z-10 flex items-center justify-between gap-4 p-6 md:p-7">
            {project.client ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#061322]/75 backdrop-blur-md border border-sky-200/25 px-3.5 py-1.5 text-xs font-semibold text-[#eaf4ff]">
                <Building2 className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />
                <span>{project.client}</span>
              </span>
            ) : (
              <span />
            )}

            <span className="w-10 h-10 rounded-full bg-[#061322]/75 backdrop-blur-md border border-sky-200/25 flex items-center justify-center text-[#e0f2fe] group-hover:bg-sky-400 group-hover:text-[#06121e] group-hover:border-sky-300 transition-all duration-200 shrink-0">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>

          {/* Bottom content overlay (always high-contrast via .dark-surface) */}
          <div className="relative z-10 mt-auto flex flex-col justify-end px-6 md:px-7 pb-6 md:pb-8 pt-24">
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-[#f0f9ff] tracking-[-0.025em] leading-tight">
              {project.title}
            </h3>

            {project.outcome && (
              <p className="mt-2.5 flex items-start gap-2 text-sm md:text-base font-medium text-[#cfe8fa] max-w-xl leading-snug">
                <CheckCircle2
                  className="w-4 h-4 mt-0.5 text-cyan-300 shrink-0"
                  aria-hidden="true"
                />
                <span>{project.outcome}</span>
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              {/* Colorized brand SVG logos only (protected by .dark-surface) */}
              <div className="flex flex-wrap items-center gap-4">
                {stackItems.map((name) => (
                  <span
                    key={name}
                    title={name}
                    className="inline-flex items-center justify-center opacity-95 group-hover:opacity-100 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <TechIcon name={name} className="w-5 h-5" branded />
                  </span>
                ))}
              </div>

              <span className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-sky-300 group-hover:text-cyan-200 transition-colors inline-flex items-center gap-1.5">
                View Case Study
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function Portfolio({ initialProjects }: { initialProjects?: any[] }) {
  const projects: ProjectRecord[] =
    initialProjects && initialProjects.length > 0
      ? initialProjects.map(normalizeProject)
      : FALLBACK_PROJECTS;

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-28 px-6 md:px-10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 70% 50%, rgba(56,189,248,0.09), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.26em] uppercase text-sky-300/80 mb-3">
              Selected Work
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold water-ink-light text-[#eaf4ff] tracking-[-0.03em]">
              Projects
            </h2>
            <p className="mt-3 text-base md:text-lg font-medium water-ink-soft text-[#a8c7de] max-w-2xl">
              Select any project below to open its full case study page, architecture, and deliverables.
            </p>
          </div>
        </div>

        {/* Asymmetric Creative Bento Grid linking to /projects/[slug] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-7">
          {projects.map((project, index) => (
            <BentoProjectCard
              key={`${project.slug}-${index}`}
              project={project}
              spanClass={getBentoSpan(index, projects.length)}
              featured={index % 4 === 0 || index % 4 === 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
