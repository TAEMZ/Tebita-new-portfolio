'use client';

import { useEffect, useState } from 'react';

// In-memory flag: resets on every full page load/refresh (so the droplet always plays),
// while staying true across internal SPA navigation (so clicking Back is instant).
let hasPlayedIntro = false;

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(() => !hasPlayedIntro);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      hasPlayedIntro = true;
      setIsVisible(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          hasPlayedIntro = true;
          setIsFading(true);
          setTimeout(() => setIsVisible(false), 300);
          return 100;
        }
        return prev + 10;
      });
    }, 32);

    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={`water-surface-dark fixed inset-0 z-[9999] bg-[#060b12] flex items-center justify-center transition-opacity duration-300 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-5">
        <span className="absolute -top-6 w-32 h-32 rounded-full border border-sky-400/30 animate-ripple-orbit" />

        <div className="relative w-16 h-20">
          <svg
            viewBox="0 0 100 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_22px_rgba(56,189,248,0.45)]"
          >
            <defs>
              <clipPath id="loaderDropletClip">
                <path d="M50 10C50 10 20 50 20 75C20 95 33.43 110 50 110C66.57 110 80 95 80 75C80 50 50 10 50 10Z" />
              </clipPath>
              <linearGradient
                id="loaderWaterFill"
                x1="50"
                y1="10"
                x2="50"
                y2="110"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#7dd3fc" />
                <stop offset="0.5" stopColor="#38bdf8" />
                <stop offset="1" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            <path
              d="M50 10C50 10 20 50 20 75C20 95 33.43 110 50 110C66.57 110 80 95 80 75C80 50 50 10 50 10Z"
              stroke="#38bdf8"
              strokeOpacity="0.6"
              strokeWidth="2"
              fill="none"
            />
            <g clipPath="url(#loaderDropletClip)">
              <rect
                x="0"
                y={110 - Math.min(progress, 100)}
                width="100"
                height={Math.min(progress, 100)}
                fill="url(#loaderWaterFill)"
                className="transition-all duration-100 ease-linear"
              />
            </g>
          </svg>
        </div>

        <div className="font-heading text-2xl font-semibold tracking-[0.14em] water-ink-light text-[#eaf4ff]">
          TEBITA <span className="font-light text-sky-300/80">TECH</span>
        </div>
      </div>
    </div>
  );
}
