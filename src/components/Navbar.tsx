import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { ThemeMode } from '../hooks/useTheme';
import { useScrollProgress } from '../hooks/useScrollReveal';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: (event: MouseEvent<HTMLButtonElement>) => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'skills', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-[#F7F6F2]/88 dark:bg-[#0B0C0E]/88 backdrop-blur-md border-b border-[#E2DFD7] dark:border-[#242830]'
          : 'bg-[#F7F6F2]/70 dark:bg-[#0B0C0E]/70 border-b border-transparent'
      }`}
    >
      {/* Compositor-only scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1D4ED8] dark:bg-[#60A5FA] origin-left transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-[var(--font-display)] text-lg font-semibold tracking-tight text-[#141413] dark:text-[#F2F1EC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] rounded-sm"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#57534E] dark:text-[#A3A09A]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`link-underline whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#141413] dark:hover:text-[#F2F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] rounded-sm ${
                  isActive ? 'is-active text-[#141413] dark:text-[#F2F1EC]' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single theme action control (+ mobile drawer toggle below md) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] text-[#141413] dark:text-[#F2F1EC] hover:border-[#1D4ED8]/50 dark:hover:border-[#60A5FA]/50 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-[color,border-color,background-color,transform] duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] cursor-pointer"
          >
            <Sun
              className={`h-[18px] w-[18px] absolute transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                theme === 'dark'
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-50 opacity-0'
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <Moon
              className={`h-[18px] w-[18px] absolute transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                theme === 'light'
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-50 opacity-0'
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] text-[#141413] dark:text-[#F2F1EC] transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
            ) : (
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E2DFD7] dark:border-[#242830] bg-[#F7F6F2] dark:bg-[#0B0C0E] px-6 py-4"
        >
          <div className="flex flex-col divide-y divide-[#E2DFD7] dark:divide-[#242830]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-[#141413] dark:text-[#F2F1EC] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
