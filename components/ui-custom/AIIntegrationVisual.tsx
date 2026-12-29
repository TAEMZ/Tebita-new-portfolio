'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Layers, Plug, ShieldCheck } from 'lucide-react';
import { TechIcon } from '@/components/ui-custom/TechIcon';

interface NodeInfo {
  id: string;
  label: string;
  note: string;
  side: 'left' | 'right' | 'center';
}

const MODELS: Array<NodeInfo & { tech: string; y: number }> = [
  {
    id: 'claude',
    label: 'Claude',
    tech: 'Claude',
    y: 52,
    side: 'left',
    note: 'Claude powers multi-step tool use, code review, and long-context reasoning across internal workflows.',
  },
  {
    id: 'openai',
    label: 'OpenAI',
    tech: 'OpenAI',
    y: 122,
    side: 'left',
    note: 'OpenAI handles structured extraction, embeddings, RAG scoring, and reliable JSON outputs.',
  },
  {
    id: 'gemini',
    label: 'Gemini',
    tech: 'Gemini',
    y: 192,
    side: 'left',
    note: 'Gemini brings multimodal document/media understanding and large-context synthesis.',
  },
  {
    id: 'groq',
    label: 'Groq',
    tech: 'Groq',
    y: 262,
    side: 'left',
    note: 'Groq delivers ultra-low-latency inference for live assistants, triage, and fast classification.',
  },
];

const INTEGRATIONS: Array<NodeInfo & { kind: 'mcp' | 'embeddings' | 'n8n' | 'guardrails'; y: number }> = [
  {
    id: 'mcp',
    label: 'MCP Servers',
    kind: 'mcp',
    y: 52,
    side: 'right',
    note: 'Custom MCP servers give models typed, permission-checked read/write access to CRMs, email, and APIs.',
  },
  {
    id: 'embeddings',
    label: 'Embeddings',
    kind: 'embeddings',
    y: 122,
    side: 'right',
    note: 'Vector embeddings in pgvector and Supabase ground responses accurately against your real company data.',
  },
  {
    id: 'n8n',
    label: 'n8n Agents',
    kind: 'n8n',
    y: 192,
    side: 'right',
    note: 'n8n agents orchestrate webhooks, retries, escalations, and multi-branch background automations.',
  },
  {
    id: 'guardrails',
    label: 'Guardrails',
    kind: 'guardrails',
    y: 262,
    side: 'right',
    note: 'Tool-level RBAC and Langfuse tracing verify every prompt, permission, and model output in production.',
  },
];

const CENTER_NODE: NodeInfo = {
  id: 'harness',
  label: 'LLM Harness',
  side: 'center',
  note: 'A unified orchestration harness managing model routing, fallbacks, schemas, retries, and evaluation.',
};

function IntegrationGlyph({ kind }: { kind: 'mcp' | 'embeddings' | 'n8n' | 'guardrails' }) {
  if (kind === 'n8n') return <TechIcon name="n8n" className="w-5 h-5 shrink-0" branded />;
  if (kind === 'mcp') return <Plug className="w-4 h-4 text-sky-300 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  if (kind === 'embeddings') return <Database className="w-4 h-4 text-cyan-300 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  return <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
}

export default function AIIntegrationVisual() {
  const [selected, setSelected] = useState<NodeInfo>(CENTER_NODE);

  const isPathHighlighted = (id: string) => {
    if (selected.id === 'harness') return true;
    return selected.id === id;
  };

  return (
    <div className="dark-surface relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-sky-200/20 bg-[#06111e] shadow-[0_24px_55px_-22px_rgba(2,132,199,0.45)] flex flex-col">
      {/* Subtle architectural grid & ambient deep-water depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 55% at 50% 48%, rgba(2,132,199,0.22), transparent 72%), radial-gradient(rgba(125,211,252,0.16) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px',
        }}
      />

      {/* Interactive Architecture Flow Canvas */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-3 sm:px-6 pt-3">
        {/* Animated SVG connection curves behind nodes */}
        <svg
          viewBox="0 0 640 314"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {MODELS.map((m, idx) => {
            const d = `M 148 ${m.y} C 228 ${m.y}, 235 157, 295 157`;
            const active = isPathHighlighted(m.id);
            return (
              <g key={m.id}>
                <path
                  d={d}
                  stroke={active ? 'rgba(56,189,248,0.48)' : 'rgba(125,211,252,0.12)'}
                  strokeWidth={active ? '1.8' : '1.2'}
                  className="transition-all duration-200"
                />
                {active && (
                  <motion.path
                    d={d}
                    stroke="#7dd3fc"
                    strokeWidth="2"
                    strokeDasharray="16 140"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [156, 0] }}
                    transition={{
                      duration: 2.6,
                      delay: idx * 0.25,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </g>
            );
          })}

          {INTEGRATIONS.map((it, idx) => {
            const d = `M 345 157 C 405 157, 412 ${it.y}, 492 ${it.y}`;
            const active = isPathHighlighted(it.id);
            return (
              <g key={it.id}>
                <path
                  d={d}
                  stroke={active ? 'rgba(34,211,238,0.48)' : 'rgba(125,211,252,0.12)'}
                  strokeWidth={active ? '1.8' : '1.2'}
                  className="transition-all duration-200"
                />
                {active && (
                  <motion.path
                    d={d}
                    stroke="#67e8f9"
                    strokeWidth="2"
                    strokeDasharray="16 140"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [156, 0] }}
                    transition={{
                      duration: 2.6,
                      delay: idx * 0.28 + 0.4,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Three-Column Interactive Nodes */}
        <div className="relative z-10 w-full h-full grid grid-cols-3 items-center gap-2 sm:gap-4 py-2">
          {/* Left: Authentic Foundation Model Logos */}
          <div className="flex flex-col justify-between h-full py-1 sm:py-3 max-w-[148px]">
            {MODELS.map((m) => {
              const isSelected = selected.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onMouseEnter={() => setSelected(m)}
                  onFocus={() => setSelected(m)}
                  onClick={() => setSelected(m)}
                  className={`flex items-center gap-2 sm:gap-2.5 rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-left transition-all border ${
                    isSelected
                      ? 'bg-[#0e2a45]/95 border-sky-300/40 shadow-[0_8px_20px_-8px_rgba(2,132,199,0.5)]'
                      : 'bg-[#0a1c30]/80 border-sky-200/10 hover:border-sky-300/30 hover:bg-[#0e263e]/90'
                  }`}
                >
                  <TechIcon name={m.tech} className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" branded />
                  <span className="font-heading text-xs sm:text-[13px] font-semibold text-[#eaf4ff] truncate">
                    {m.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center: LLM Harness Hub */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onMouseEnter={() => setSelected(CENTER_NODE)}
              onFocus={() => setSelected(CENTER_NODE)}
              onClick={() => setSelected(CENTER_NODE)}
              className={`group flex flex-col items-center gap-1.5 sm:gap-2 rounded-2xl px-3 sm:px-5 py-3 sm:py-4 border transition-all backdrop-blur-md ${
                selected.id === 'harness'
                  ? 'bg-[#0d2d4a]/95 border-sky-300/50 shadow-[0_14px_34px_-10px_rgba(2,132,199,0.65)]'
                  : 'bg-[#0a1f34]/80 border-sky-200/20 hover:border-sky-300/40'
              }`}
            >
              <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-sky-300" strokeWidth={1.7} aria-hidden="true" />
              <span className="font-heading text-xs sm:text-sm font-semibold text-[#f0f9ff] whitespace-nowrap">
                LLM Harness
              </span>
              <span className="hidden sm:block text-[10px] font-mono text-sky-200/70 whitespace-nowrap">
                Routing &amp; Schemas
              </span>
            </button>
          </div>

          {/* Right: Integrations & Execution Layer */}
          <div className="flex flex-col justify-between h-full py-1 sm:py-3 max-w-[158px] ml-auto w-full">
            {INTEGRATIONS.map((it) => {
              const isSelected = selected.id === it.id;
              return (
                <button
                  key={it.id}
                  type="button"
                  onMouseEnter={() => setSelected(it)}
                  onFocus={() => setSelected(it)}
                  onClick={() => setSelected(it)}
                  className={`flex items-center gap-2 sm:gap-2.5 rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 text-left transition-all border ${
                    isSelected
                      ? 'bg-[#0e2a45]/95 border-cyan-300/40 shadow-[0_8px_20px_-8px_rgba(34,211,238,0.45)]'
                      : 'bg-[#0a1c30]/80 border-sky-200/10 hover:border-sky-300/30 hover:bg-[#0e263e]/90'
                  }`}
                >
                  <IntegrationGlyph kind={it.kind} />
                  <span className="font-heading text-xs sm:text-[13px] font-semibold text-[#eaf4ff] truncate">
                    {it.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clean Bottom Caption Bar Explaining Hovered / Selected Node */}
      <div className="relative z-10 px-4 sm:px-5 py-2.5 sm:py-3 border-t border-sky-300/10 bg-[#050d17]/80 backdrop-blur-md flex items-center gap-3">
        <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 shrink-0">
          {selected.label}
        </span>
        <span className="text-[11px] sm:text-xs font-normal text-[#cfe4f5] truncate">
          {selected.note}
        </span>
      </div>
    </div>
  );
}
