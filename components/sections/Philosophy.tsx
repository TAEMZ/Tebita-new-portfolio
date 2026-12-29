'use client';

import { ArrowRight } from 'lucide-react';

export default function Philosophy({
  initialPhilosophy,
}: {
  initialPhilosophy?: any[];
}) {
  const philosophyHighlights = initialPhilosophy?.[0]?.content
    ?.map((c: any) => c.point)
    .filter(Boolean) || [
    'Practical implementation over theoretical complexity',
    'Unified data pipelines and maintainable web architecture',
    'AI integrated as a dependable operational tool',
    'Minimal, readable systems with measurable business value',
  ];

  return (
    <section
      id="philosophy"
      className="relative py-28 md:py-36 border-t border-sky-300/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 25% 50%, rgba(56,189,248,0.12), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Crystalline Water Droplet & Concentric Ripple Centerpiece */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center">
              {/* Soft caustic pool */}
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    'radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(14,165,233,0.18) 50%, transparent 75%)',
                }}
              />

              {/* Concentric expanding water ripples */}
              <span
                aria-hidden="true"
                className="absolute w-56 h-56 rounded-full border border-sky-400/30 animate-ripple-orbit"
              />
              <span
                aria-hidden="true"
                className="absolute w-56 h-56 rounded-full border border-cyan-300/25 animate-ripple-orbit"
                style={{ animationDelay: '1.6s' }}
              />
              <span
                aria-hidden="true"
                className="absolute w-56 h-56 rounded-full border border-sky-300/20 animate-ripple-orbit"
                style={{ animationDelay: '3.2s' }}
              />

              {/* Sculptural 3D Glass Droplet */}
              <svg
                viewBox="0 0 180 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="relative z-10 w-40 h-48 sm:w-48 sm:h-56 animate-gentle-bob drop-shadow-[0_24px_45px_rgba(14,165,233,0.48)]"
              >
                <defs>
                  <radialGradient id="dropBody3D" cx="38%" cy="38%" r="68%">
                    <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
                    <stop offset="28%" stopColor="#7dd3fc" stopOpacity="0.88" />
                    <stop offset="62%" stopColor="#0ea5e9" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.94" />
                  </radialGradient>
                  <linearGradient id="dropRim" x1="90" y1="10" x2="90" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.85" />
                  </linearGradient>
                  <radialGradient id="dropSpec" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <path
                  d="M90 12C90 12 24 88 24 138C24 176.66 53.55 208 90 208C126.45 208 156 176.66 156 138C156 88 90 12 90 12Z"
                  fill="url(#dropBody3D)"
                  stroke="url(#dropRim)"
                  strokeWidth="2"
                />

                {/* Specular crescent highlight */}
                <ellipse
                  cx="63"
                  cy="118"
                  rx="14"
                  ry="32"
                  transform="rotate(-14 63 118)"
                  fill="url(#dropSpec)"
                  opacity="0.65"
                />

                {/* Subtle bottom caustic reflection */}
                <path
                  d="M62 178C74 190 104 192 122 176"
                  stroke="#bae6fd"
                  strokeOpacity="0.6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Pinpoint glints */}
                <circle cx="72" cy="80" r="4.5" fill="#ffffff" fillOpacity="0.8" />
                <circle cx="116" cy="158" r="3" fill="#cffafe" fillOpacity="0.55" />
              </svg>

              {/* Horizontal ripple reflection beneath droplet */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 w-40 h-4 rounded-full blur-sm"
                style={{
                  background:
                    'radial-gradient(ellipse, rgba(56,189,248,0.45) 0%, transparent 72%)',
                }}
              />
            </div>
          </div>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-sky-300/80 mb-4">
                Principles
              </p>
              <h2 className="text-4xl md:text-6xl font-bold water-ink-light text-[#eaf4ff] tracking-tight">
                About Us
              </h2>
              <div
                className="mt-6 w-20 h-0.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300/20"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-5 text-base md:text-lg water-ink-soft text-[#a8c7de] leading-relaxed">
              <p>
                Tebita means droplet. One thoughtful system creates ripples across your entire organization. We prioritize{' '}
                <span className="water-ink-light text-[#eaf4ff] font-medium">
                  long-term partnerships over one-off builds.
                </span>
              </p>

              <p>
                We design{' '}
                <span className="liquid-text font-medium">
                  sustainable foundations for growth
                </span>
                , rooted in clear architecture, practical automation, and respect for the teams who operate them every day.
              </p>
            </div>

            <ul className="pt-4 space-y-3.5">
              {philosophyHighlights.map((point: string, idx: number) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm md:text-base water-ink-soft text-[#b8d4e8]"
                >
                  <ArrowRight
                    className="w-4 h-4 mt-1 text-sky-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <blockquote className="border-l-2 border-sky-400/70 pl-5 py-1 italic text-base md:text-lg water-ink-light text-[#e0f2fe]">
              &ldquo;Reliable software removes friction quietly, connecting systems so teams can focus on decisions that matter.&rdquo;
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
