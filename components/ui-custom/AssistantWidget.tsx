'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Loader2, MessageSquare, RotateCcw, X } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const STARTER_PROMPTS = [
  'Tell me about TenderFlow',
  "How does Tabflows' 7-agent team work?",
  'What did you build for Vascom Engineering?',
  'Tell me about Medrek Intake Desk',
];

function DropletMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="assistantDropGrad" x1="25%" y1="15%" x2="78%" y2="92%">
          <stop offset="0%" stopColor="#93dafc" />
          <stop offset="48%" stopColor="#2094d1" />
          <stop offset="100%" stopColor="#075985" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.4C12 2.4 5.2 10.1 5.2 14.8C5.2 18.6 8.24 21.6 12 21.6C15.76 21.6 18.8 18.6 18.8 14.8C18.8 10.1 12 2.4 12 2.4Z"
        fill="url(#assistantDropGrad)"
      />
      <ellipse
        cx="9.6"
        cy="13.2"
        rx="1.15"
        ry="2.2"
        transform="rotate(20 9.6 13.2)"
        fill="rgba(240,249,255,0.45)"
      />
    </svg>
  );
}

/** Safely render **bold** and internal markdown links [Label](/path) without dangerouslySetInnerHTML */
function renderFormattedInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\(\/[^)\s]*\)|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    if (linkMatch) {
      return (
        <Link
          key={`lnk-${idx}`}
          href={linkMatch[2]}
          className="underline decoration-sky-400/50 underline-offset-2 font-medium text-sky-300 hover:text-cyan-200 transition-colors"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={`bld-${idx}`} className="font-semibold">
          {boldMatch[1]}
        </strong>
      );
    }
    return <Fragment key={`txt-${idx}`}>{part}</Fragment>;
  });
}

function renderMessageContent(text: string) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, i) => {
        if (!line.trim()) {
          return <div key={i} className="h-0.5" />;
        }
        return <p key={i}>{renderFormattedInline(line)}</p>;
      })}
    </div>
  );
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setTimeout(() => launcherRef.current?.focus(), 0);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  const sendMessage = async (rawText: string) => {
    const content = rawText.trim();
    if (!content || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'Unable to get a response right now.');
        return;
      }

      if (typeof data?.reply === 'string' && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply.trim() }]);
      } else {
        setError('Received an empty response. Please try again.');
      }
    } catch {
      setError('Network error while contacting the assistant.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Tebita Assistant"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="assistant-shell w-[calc(100vw-2.5rem)] sm:w-[368px] h-[500px] max-h-[calc(100vh-6.5rem)] rounded-2xl overflow-hidden flex flex-col"
          >
            {/* Minimal Header */}
            <div className="px-4 py-3.5 border-b border-sky-300/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <DropletMark className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-heading text-sm font-semibold water-ink-light text-[#eaf4ff] leading-tight">
                    Tebita Assistant
                  </h2>
                  <p className="text-[11px] font-normal water-ink-muted text-[#7aa3bf] truncate">
                    Ask about projects, services &amp; stack
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setError(null);
                    }}
                    aria-label="Start new conversation"
                    title="New conversation"
                    className="w-7 h-7 rounded-lg flex items-center justify-center water-ink-muted text-[#7aa3bf] hover:bg-sky-400/10 hover:text-[#eaf4ff] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setTimeout(() => launcherRef.current?.focus(), 0);
                  }}
                  aria-label="Close assistant"
                  className="w-7 h-7 rounded-lg flex items-center justify-center water-ink-muted text-[#7aa3bf] hover:bg-sky-400/10 hover:text-[#eaf4ff] transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 py-4 space-y-5">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col justify-between gap-4 py-1">
                  <div className="space-y-1.5 px-1">
                    <p className="text-sm font-medium water-ink-light text-[#eaf4ff]">
                      How can I help?
                    </p>
                    <p className="text-[13px] font-normal water-ink-soft text-[#a8c7de] leading-relaxed">
                      Explore case studies, automation services, tech stack, or how to get in touch.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="w-full text-left rounded-xl px-3.5 py-2.5 text-[13px] font-normal border border-sky-300/10 bg-sky-400/5 water-ink-soft text-[#cfe4f5] hover:bg-sky-400/10 hover:border-sky-300/20 hover:text-[#eaf4ff] transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, idx) =>
                  msg.role === 'user' ? (
                    <div key={idx} className="flex justify-end">
                      <div className="assistant-user-bubble max-w-[82%] rounded-2xl rounded-br-sm px-3.5 py-2 text-[13.5px] font-normal leading-relaxed">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div key={idx} className="flex items-start gap-2.5">
                      <DropletMark className="w-4 h-4 shrink-0 mt-1 opacity-90" />
                      <div className="min-w-0 flex-1 text-[13.5px] font-normal water-ink-light text-[#e3effa]">
                        {renderMessageContent(msg.content)}
                      </div>
                    </div>
                  )
                )
              )}

              {loading && (
                <div className="flex items-center gap-2.5 text-xs font-normal water-ink-muted text-[#7aa3bf]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" aria-hidden="true" />
                  <span>Thinking...</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs font-normal text-rose-400"
                >
                  {error}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Quiet Composer */}
            <form onSubmit={handleSubmit} className="p-3 pt-2">
              <div className="assistant-input-wrap flex items-end gap-2 rounded-xl px-3 py-1.5 transition-colors">
                <label htmlFor="assistant-input" className="sr-only">
                  Ask Tebita Assistant
                </label>
                <textarea
                  ref={inputRef}
                  id="assistant-input"
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder="Ask about a project or service..."
                  className="flex-1 max-h-24 min-h-[30px] py-1 resize-none bg-transparent text-[13.5px] font-normal water-ink-light text-[#eaf4ff] placeholder:text-[#7093ad] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors bg-sky-400/10 text-sky-300 hover:bg-sky-400/20 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Understated Frosted-Glass Launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close Tebita Assistant' : 'Open Tebita Assistant'}
        className="assistant-launcher w-12 h-12 rounded-full flex items-center justify-center focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:outline-none"
      >
        {open ? (
          <X className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <MessageSquare className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
