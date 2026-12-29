import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SafeImage } from './SafeImage';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="top"
      className="mx-auto max-w-[1200px] px-6 md:px-10 pt-12 pb-14 md:pt-18 md:pb-20"
    >
      {/* Balanced editorial hero with compact profile avatar */}
      <div className="flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-10 lg:gap-16">
        {/* Left typographic anchor */}
        <div className="max-w-3xl space-y-6">
          <div
            className="animate-hero-rise flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#57534E] dark:text-[#A3A09A]"
            style={{ animationDelay: '0ms' }}
          >
            <span>{PROFILE.handle}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.region}</span>
          </div>

          <h1
            className="animate-hero-rise font-[var(--font-display)] text-balance font-semibold tracking-[-0.035em] leading-[1.04] text-[#141413] dark:text-[#F2F1EC]"
            style={{
              fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
              animationDelay: '70ms',
            }}
          >
            Engineering secure software for real-world scale.
          </h1>

          {/* Smooth masked role switcher */}
          <div
            className="animate-hero-rise flex items-center gap-3 text-lg md:text-xl text-[#57534E] dark:text-[#A3A09A]"
            style={{ animationDelay: '140ms' }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <span className="shrink-0">Working as</span>
            <span
              className="relative inline-flex h-[1.5em] overflow-hidden font-medium text-[#1D4ED8] dark:text-[#60A5FA]"
              aria-live="polite"
            >
              <span key={PROFILE.roles[roleIndex]} className="animate-role-in whitespace-nowrap">
                {PROFILE.roles[roleIndex]}
              </span>
            </span>
          </div>

          <p
            className="animate-hero-rise max-w-[58ch] text-base md:text-[17px] leading-[1.68] text-[#57534E] dark:text-[#A3A09A]"
            style={{ animationDelay: '210ms' }}
          >
            {PROFILE.heroLead}
          </p>

          {/* Primary CTA + quiet secondary text link */}
          <div
            className="animate-hero-rise flex flex-wrap items-center gap-6 pt-3"
            style={{ animationDelay: '280ms' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#141413] dark:bg-[#F2F1EC] px-6 py-3 text-sm font-medium text-[#F7F6F2] dark:text-[#0B0C0E] hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0C0E] transition-[background-color,color,transform] duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2] dark:focus-visible:ring-offset-[#0B0C0E]"
            >
              <span>View Selected Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group link-underline inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] dark:text-[#F2F1EC] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Compact circular profile photo */}
        <div
          className="animate-hero-rise shrink-0 flex flex-row lg:flex-col items-center lg:items-center gap-5 lg:gap-4"
          style={{ animationDelay: '150ms' }}
        >
          <div className="h-24 w-24 sm:h-28 sm:w-28 lg:h-44 lg:w-44 rounded-full overflow-hidden border border-[#E2DFD7] dark:border-[#242830] bg-[#EFECE6] dark:bg-[#131518] shadow-sm">
            <SafeImage
              src={PROFILE.portrait}
              alt="Profile photo of Edward Afful"
              fallbackLabel="Edward Afful"
              loading="eager"
              containerClassName="h-full w-full"
              className="h-full w-full object-cover object-[50%_62%] scale-[1.12]"
            />
          </div>

          <div className="text-left lg:text-center space-y-0.5">
            <p className="font-[var(--font-display)] text-base font-semibold tracking-[-0.02em] text-[#141413] dark:text-[#F2F1EC]">
              {PROFILE.name}
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#A3A09A]">
              {PROFILE.location}
            </p>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip below the split */}
      <div className="mt-14 md:mt-16 pt-8 border-t border-[#E2DFD7] dark:border-[#242830] grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6">
        {PROFILE.facts.map((fact) => (
          <div key={fact.label} className="space-y-1.5">
            <p className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A]">
              {fact.label}
            </p>
            <p className="text-sm md:text-[15px] font-medium text-[#141413] dark:text-[#F2F1EC]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
