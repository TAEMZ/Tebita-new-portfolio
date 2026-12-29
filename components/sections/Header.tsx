'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';

const INDUSTRIES = [
  { label: 'Retail & eCommerce', href: '/industries/retail-ecommerce' },
  { label: 'Fintech', href: '/industries/fintech' },
  { label: 'Transport & Logistics', href: '/industries/transportation-logistics' },
  { label: 'Enterprises', href: '/industries/enterprises' },
  { label: 'EdTech', href: '/industries/edtech' },
  { label: 'Healthcare', href: '/industries/healthcare' },
  { label: 'Automotive', href: '/industries/automotive' },
  { label: 'Startups', href: '/industries/startups' },
  { label: 'Travel & Hospitality', href: '/industries/travel-hospitality' },
  { label: 'Real Estate', href: '/industries/real-estate' },
  { label: 'On Demand', href: '/industries/on-demand' },
  { label: 'Gov & Public', href: '/industries/government-public-sector' },
];

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#impact' },
  { label: 'Technology', href: '/#techstack' },
  { label: 'Projects', href: '/#portfolio' },
  { label: 'About', href: '/#philosophy' },
  { label: 'Contact', href: '/#footer' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    if (savedTheme === 'dark') {
      setTheme('dark');
      document.documentElement.classList.remove('light-theme');
    } else {
      setTheme('light');
      document.documentElement.classList.add('light-theme');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIndustriesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  };

  const isIndustriesActive = pathname?.startsWith('/industries');
  const isProjectsActive = pathname?.startsWith('/projects');

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'scrolled-bar bg-[#060b12]/80 backdrop-blur-xl py-3 border-b border-sky-300/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
          {/* Refined Geometric Droplet Wordmark */}
          <Link href="/" prefetch className="flex items-center gap-2.5 group shrink-0">
            <span className="water-sink-logo-group">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-7 h-7"
              >
                <defs>
                  <linearGradient
                    id="tebitaDropletGrad"
                    x1="7"
                    y1="3"
                    x2="17"
                    y2="22"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#bae6fd" />
                    <stop offset="0.48" stopColor="#2698d4" />
                    <stop offset="1" stopColor="#075985" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2.5C12 2.5 5 10.5 5 15C5 18.866 8.13401 22 12 22C15.866 22 19 18.866 19 15C19 10.5 12 2.5 12 2.5Z"
                  fill="url(#tebitaDropletGrad)"
                />
                <path
                  d="M9.4 12.2C9 13.1 8.6 14.3 8.6 15.4C8.6 17.1 10 18.5 11.7 18.6"
                  stroke="#f0f9ff"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <span className="font-heading text-lg md:text-xl font-semibold tracking-[-0.025em] flex items-center gap-1">
              <span className="water-ink-light text-[#eaf4ff]">Tebita</span>
              <span className="font-normal text-sky-300/80 group-hover:text-sky-200 transition-colors">
                Tech
              </span>
            </span>
          </Link>

          {/* Centered Floating Frosted-Glass Navigation Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 px-1.5 py-1.5 rounded-full border border-sky-300/10 bg-[#0a1626]/60 backdrop-blur-xl shadow-[0_8px_24px_-14px_rgba(0,0,0,0.5)] light-nav-pill"
          >
            {NAV_LINKS.slice(0, 2).map((link) => {
              const active = link.href === '/' && pathname === '/';
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-sans font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? 'bg-sky-400/10 water-ink-light text-[#eaf4ff]'
                      : 'water-ink-soft text-[#a8c7de] hover:text-[#eaf4ff] hover:bg-sky-400/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Industries Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => {
                setIndustriesOpen(true);
                INDUSTRIES.slice(0, 6).forEach((ind) => router.prefetch(ind.href));
              }}
              onMouseLeave={() => setIndustriesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIndustriesOpen((prev) => !prev)}
                aria-expanded={industriesOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13.5px] font-sans font-medium tracking-[-0.01em] transition-colors ${
                  isIndustriesActive || industriesOpen
                    ? 'bg-sky-400/10 water-ink-light text-[#eaf4ff]'
                    : 'water-ink-soft text-[#a8c7de] hover:text-[#eaf4ff] hover:bg-sky-400/5'
                }`}
              >
                Industries
                <ChevronDown
                  className={`w-3.5 h-3.5 text-sky-300/80 transition-transform duration-200 ${
                    industriesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {industriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[600px]"
                  >
                    <div className="assistant-shell rounded-2xl p-3">
                      <div className="grid grid-cols-3 gap-1">
                        {INDUSTRIES.map((industry) => {
                          const isCurrent = pathname === industry.href;
                          return (
                            <Link
                              key={industry.href}
                              href={industry.href}
                              prefetch
                              onMouseEnter={() => router.prefetch(industry.href)}
                              onClick={() => setIndustriesOpen(false)}
                              className={`group flex items-center justify-between gap-2 px-3 py-2.5 text-[13px] font-sans font-medium rounded-xl transition-colors ${
                                isCurrent
                                  ? 'bg-sky-400/10 water-ink-light text-[#eaf4ff]'
                                  : 'water-ink-soft text-[#b8d4e8] hover:text-[#eaf4ff] hover:bg-sky-400/10'
                              }`}
                            >
                              <span className="truncate">{industry.label}</span>
                              <ArrowUpRight
                                className="w-3 h-3 opacity-0 group-hover:opacity-70 text-sky-300 shrink-0 transition-opacity"
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.slice(2).map((link) => {
              const active = link.href === '/#portfolio' && isProjectsActive;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-sans font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? 'bg-sky-400/10 water-ink-light text-[#eaf4ff]'
                      : 'water-ink-soft text-[#a8c7de] hover:text-[#eaf4ff] hover:bg-sky-400/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Compact Circular Theme Toggle + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="water-sink-btn hidden lg:inline-flex items-center justify-center w-9 h-9 rounded-full border border-sky-300/10 bg-[#0a1626]/60 hover:bg-sky-400/10 hover:border-sky-300/30 transition-colors light-nav-pill"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-sky-200" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-sky-700" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-full border border-sky-300/20 bg-sky-400/5 hover:border-sky-300/40 text-sky-200 transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation */}
      <div
        className={`lg:hidden fixed inset-0 z-40 water-surface-dark bg-[#060b12]/95 backdrop-blur-xl transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col h-full justify-start pt-24 pb-10 px-6 overflow-y-auto scrollbar-hide"
        >
          <div className="flex flex-col gap-1 w-full max-w-md mx-auto">
            {NAV_LINKS.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading py-3 text-xl font-medium water-ink-light text-[#eaf4ff] border-b border-sky-300/10 hover:text-sky-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Industries Accordion */}
            <div className="border-b border-sky-300/10">
              <button
                type="button"
                onClick={() => setMobileIndustriesOpen((prev) => !prev)}
                aria-expanded={mobileIndustriesOpen}
                className="font-heading w-full py-3 flex items-center justify-between text-xl font-medium water-ink-light text-[#eaf4ff]"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-5 h-5 text-sky-400 transition-transform duration-200 ${
                    mobileIndustriesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileIndustriesOpen && (
                <div className="grid grid-cols-2 gap-1.5 pb-4">
                  {INDUSTRIES.map((industry) => (
                    <Link
                      key={industry.href}
                      href={industry.href}
                      prefetch
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileIndustriesOpen(false);
                      }}
                      className="px-3 py-2 text-sm font-sans water-ink-soft text-[#a8c7de] hover:text-sky-200 rounded-xl hover:bg-sky-400/10 transition-colors"
                    >
                      {industry.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {NAV_LINKS.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={() => setMobileMenuOpen(false)}
                className="font-heading py-3 text-xl font-medium water-ink-light text-[#eaf4ff] border-b border-sky-300/10 hover:text-sky-300 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="mt-8 self-start inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-sky-300/20 bg-sky-400/10 text-sm font-sans font-medium water-ink-light text-[#eaf4ff] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Moon className="w-4 h-4 text-sky-300" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
