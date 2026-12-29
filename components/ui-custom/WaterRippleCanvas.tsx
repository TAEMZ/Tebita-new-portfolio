'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TechIcon } from '@/components/ui-custom/TechIcon';

const RIPPLE_STACK = [
  'n8n',
  'Make',
  'Zapier',
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'PostgreSQL',
  'MongoDB',
  'Supabase',
  'Node.js',
  'Redis',
  'OpenAI',
  'Claude',
  'LangChain',
];

interface WavePacket {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  maxRadius: number;
  strength: number;
  crests: number;
  isClick: boolean;
}

interface EchoLogo {
  id: string;
  name: string;
  dx: number;
  dy: number;
  size: number;
  rotate: number;
  driftX: number;
  driftY: number;
}

interface LogoRipple {
  id: number;
  x: number;
  y: number;
  logos: EchoLogo[];
}

export default function WaterRippleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wavesRef = useRef<WavePacket[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastMoveRef = useRef<{ x: number; y: number; time: number }>({
    x: -999,
    y: -999,
    time: 0,
  });
  const isLightRef = useRef<boolean>(false);

  const [logoRipples, setLogoRipples] = useState<LogoRipple[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const syncTheme = () => {
      isLightRef.current = document.documentElement.classList.contains('light-theme');
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawFrame = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const light = isLightRef.current;
      const active: WavePacket[] = [];

      for (const wave of wavesRef.current) {
        const elapsed = now - wave.startTime;
        const progress = elapsed / wave.duration;
        if (progress >= 1) continue;
        active.push(wave);

        // Smooth physical slowdown as ripple expands outward
        const eased = 1 - Math.pow(1 - progress, 2.35);
        const envelope = Math.pow(1 - progress, 1.55) * wave.strength;

        // Soft caustic glow flash at drop center (first ~40% of click wave)
        if (wave.isClick && progress < 0.45) {
          const flashAlpha = (1 - progress / 0.45) * (light ? 0.14 : 0.16);
          const flashR = 14 + eased * 68;
          const grad = ctx.createRadialGradient(wave.x, wave.y, 0, wave.x, wave.y, flashR);
          if (light) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${flashAlpha * 1.1})`);
            grad.addColorStop(0.45, `rgba(56, 189, 248, ${flashAlpha * 0.65})`);
            grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          } else {
            grad.addColorStop(0, `rgba(186, 230, 253, ${flashAlpha * 0.9})`);
            grad.addColorStop(0.5, `rgba(56, 189, 248, ${flashAlpha * 0.45})`);
            grad.addColorStop(1, 'rgba(14, 165, 233, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, flashR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw multi-crest concentric refraction waves (shadow trough + bright specular crest)
        for (let c = 0; c < wave.crests; c++) {
          const crestOffset = c * (wave.isClick ? 0.14 : 0.2);
          const cp = progress - crestOffset;
          if (cp <= 0 || cp >= 1) continue;

          const cEased = 1 - Math.pow(1 - cp, 2.2);
          const radius = 6 + cEased * wave.maxRadius;
          const cFade = Math.pow(1 - cp, 1.45) * (1 - c * 0.26) * envelope;
          const bandWidth = wave.isClick ? 12 + cEased * 10 : 7 + cEased * 6;

          // Radial water-surface gradient creating realistic concave/convex shimmer
          const ringGrad = ctx.createRadialGradient(
            wave.x,
            wave.y,
            Math.max(0.5, radius - bandWidth),
            wave.x,
            wave.y,
            radius + bandWidth
          );

          if (light) {
            ringGrad.addColorStop(0, 'rgba(2, 132, 199, 0)');
            ringGrad.addColorStop(0.32, `rgba(3, 105, 161, ${cFade * 0.15})`); // shadow trough
            ringGrad.addColorStop(0.56, `rgba(255, 255, 255, ${cFade * 0.45})`); // specular highlight
            ringGrad.addColorStop(0.76, `rgba(56, 189, 248, ${cFade * 0.22})`); // sky caustic edge
            ringGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          } else {
            ringGrad.addColorStop(0, 'rgba(14, 165, 233, 0)');
            ringGrad.addColorStop(0.28, `rgba(2, 10, 22, ${cFade * 0.32})`); // shadow trough
            ringGrad.addColorStop(0.55, `rgba(186, 230, 253, ${cFade * 0.34})`); // bright water crest
            ringGrad.addColorStop(0.76, `rgba(34, 211, 238, ${cFade * 0.2})`); // aqua rim
            ringGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
          }

          ctx.strokeStyle = ringGrad;
          ctx.lineWidth = bandWidth * 1.45;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
          ctx.stroke();

          // Hairline directional specular glint on the top-left side of each crest
          ctx.save();
          ctx.strokeStyle = light
            ? `rgba(255, 255, 255, ${cFade * 0.55})`
            : `rgba(224, 242, 254, ${cFade * 0.38})`;
          ctx.lineWidth = wave.isClick ? 1.35 : 0.9;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, radius + 1.5, Math.PI * 0.95, Math.PI * 1.68);
          ctx.stroke();
          ctx.restore();
        }
      }

      wavesRef.current = active;
      if (active.length > 0) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      } else {
        rafRef.current = null;
      }
    };

    const ensureLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      }
    };

    const spawnWave = (wave: WavePacket) => {
      wavesRef.current.push(wave);
      if (wavesRef.current.length > 26) {
        wavesRef.current.shift();
      }
      ensureLoop();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dx = e.clientX - lastMoveRef.current.x;
      const dy = e.clientY - lastMoveRef.current.y;
      const dist = Math.hypot(dx, dy);

      // Distance + time throttling for organic trailing wakes at 60fps
      if (dist > 34 && now - lastMoveRef.current.time > 48) {
        lastMoveRef.current = { x: e.clientX, y: e.clientY, time: now };
        spawnWave({
          x: e.clientX,
          y: e.clientY,
          startTime: now,
          duration: 1450,
          maxRadius: Math.min(130, 68 + dist * 0.45),
          strength: 0.52,
          crests: 2,
          isClick: false,
        });
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const now = performance.now();
      spawnWave({
        x: e.clientX,
        y: e.clientY,
        startTime: now,
        duration: 2350,
        maxRadius: 235,
        strength: 1,
        crests: 3,
        isClick: true,
      });

      const id = nextIdRef.current++;
      const logoCount = 1 + (id % 2);
      const logos: EchoLogo[] = Array.from({ length: logoCount }, (_, i) => {
        const name = RIPPLE_STACK[Math.floor(Math.random() * RIPPLE_STACK.length)];
        const angle = Math.random() * Math.PI * 2;
        const radius = 34 + Math.random() * 44;
        const driftDist = 40 + Math.random() * 38;
        return {
          id: `${id}-${i}`,
          name,
          dx: Math.cos(angle) * radius,
          dy: Math.sin(angle) * radius,
          size: 26 + Math.floor(Math.random() * 14),
          rotate: -12 + Math.random() * 24,
          driftX: Math.cos(angle) * driftDist,
          driftY: Math.sin(angle) * driftDist,
        };
      });

      setLogoRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY, logos }]);
      const timer = window.setTimeout(() => {
        setLogoRipples((prev) => prev.filter((item) => item.id !== id));
      }, 2200);
      timersRef.current.push(timer);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="water-ripple-layer fixed inset-0 pointer-events-none overflow-hidden z-[1]"
    >
      {/* Subtle full-page water caustic sheen */}
      <div className="water-ambient-caustics absolute inset-0" />

      {/* Realistic multi-crest HTML5 Canvas water ripple layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Very low-contrast stack logos rippling outward with click splashes */}
      <AnimatePresence>
        {logoRipples.map((wave) => (
          <div
            key={wave.id}
            style={{
              left: wave.x,
              top: wave.y,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {wave.logos.map((logo) => (
              <motion.div
                key={logo.id}
                initial={{
                  x: logo.dx * 0.35,
                  y: logo.dy * 0.35,
                  scale: 0.72,
                  opacity: 0,
                  rotate: logo.rotate - 6,
                }}
                animate={{
                  x: [logo.dx * 0.5, logo.dx + logo.driftX],
                  y: [logo.dy * 0.5, logo.dy + logo.driftY],
                  scale: [0.85, 1.2],
                  opacity: [0, 0.12, 0.06, 0],
                  rotate: logo.rotate + 6,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2.1,
                  ease: [0.22, 1, 0.36, 1],
                  times: [0, 0.22, 0.65, 1],
                }}
                style={{
                  width: logo.size,
                  height: logo.size,
                  left: '50%',
                  top: '50%',
                  marginLeft: -(logo.size / 2),
                  marginTop: -(logo.size / 2),
                }}
                className="water-echo-logo absolute flex items-center justify-center"
              >
                <TechIcon
                  name={logo.name}
                  className="w-full h-full"
                  branded={false}
                />
              </motion.div>
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
