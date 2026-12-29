'use client';

import { useEffect, useState } from 'react';

function DropletCounter({
  label,
  value,
  suffix = '',
  index,
}: {
  label: string;
  value: number;
  suffix?: string;
  index: number;
}) {
  const [count, setCount] = useState(value);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    setCount(0);
    const duration = 1400;
    const steps = 42;
    const stepTime = duration / steps;
    let current = 0;
    let interval: ReturnType<typeof setInterval> | undefined;

    const timer = setTimeout(() => {
      interval = setInterval(() => {
        current += value / steps;
        if (current >= value) {
          setCount(value);
          if (interval) clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, stepTime);
    }, index * 140);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [value, index]);

  const animDelay = `${index * 0.65}s`;

  return (
    <div className="relative flex flex-col items-center justify-center py-6 px-4">
      {/* Subtle falling droplet & surface ripple */}
      <div
        aria-hidden="true"
        className="relative w-16 h-14 flex items-center justify-center mb-3"
      >
        <svg
          width="12"
          height="16"
          viewBox="0 0 14 18"
          fill="none"
          className="animate-droplet-fall absolute top-0"
          style={{ animationDelay: animDelay }}
        >
          <defs>
            <linearGradient id={`drop-${index}`} x1="7" y1="0" x2="7" y2="18" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e0f2fe" />
              <stop offset="0.55" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <path
            d="M7 1C7 1 1.5 7.5 1.5 11.2C1.5 14.3 3.96 16.8 7 16.8C10.04 16.8 12.5 14.3 12.5 11.2C12.5 7.5 7 1 7 1Z"
            fill={`url(#drop-${index})`}
          />
        </svg>

        <span
          className="absolute bottom-1 w-9 h-2.5 rounded-full border border-sky-400/50 animate-ripple-expand"
          style={{ animationDelay: animDelay }}
        />
      </div>

      {/* Borderless numeric counter */}
      <div className="text-4xl sm:text-5xl md:text-6xl font-bold font-mono metric-numeral tabular-nums tracking-tight leading-none">
        {count}
        <span className="text-2xl sm:text-3xl md:text-4xl align-top ml-0.5">{suffix}</span>
      </div>

      <div className="mt-3 text-xs font-mono uppercase tracking-[0.2em] water-ink-soft text-[#9ec5de] text-center">
        {label}
      </div>
    </div>
  );
}

export default function LiveMetrics({ initialMetrics }: { initialMetrics?: any[] }) {
  const fallbackMetrics = [
    { label: 'System Uptime', value: 99, suffix: '%' },
    { label: 'Workflows Delivered', value: 140, suffix: '+' },
    { label: 'Integrations Supported', value: 50, suffix: '+' },
    { label: 'Client Retention', value: 94, suffix: '%' },
  ];

  const metrics =
    initialMetrics && initialMetrics.length > 0
      ? initialMetrics.map((m: any) => ({
          label: m.label,
          value: m.value,
          suffix: m.suffix || '',
        }))
      : fallbackMetrics;

  const gridCols =
    metrics.length === 1
      ? 'grid-cols-1'
      : metrics.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : metrics.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section
      aria-label="Key metrics"
      className="relative py-20 md:py-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(14,165,233,0.1), transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <div className={`grid ${gridCols} gap-8 items-center`}>
          {metrics.map((metric, index) => (
            <DropletCounter
              key={`${metric.label}-${index}`}
              label={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
