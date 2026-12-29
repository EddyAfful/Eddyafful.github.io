import { PROFILE } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Scalable Architecture',
    detail:
      'Applications structured for clarity, predictable maintenance, and steady growth across web, mobile, and server environments.',
  },
  {
    index: '02',
    title: 'API Security & Integrity',
    detail:
      'Authentication discipline, careful input validation, and dependable relational or document data flows built in from day one.',
  },
  {
    index: '03',
    title: 'Privacy-First Engineering',
    detail:
      'Thoughtful data minimization and responsible system design suited to modern software operating in the age of AI.',
  },
];

export function AboutSection() {
  const headerReveal = useScrollReveal<HTMLDivElement>();
  const bodyReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] px-6 md:px-10 py-20 md:py-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div
          ref={headerReveal.ref}
          className={`lg:col-span-4 space-y-4 reveal-item ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <p className="font-[var(--font-mono)] text-xs text-[#57534E] dark:text-[#A3A09A] tabular-nums">
            01 · About
          </p>
          <h2 className="font-[var(--font-display)] text-balance text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#141413] dark:text-[#F2F1EC]">
            Thoughtful engineering built to last.
          </h2>
        </div>

        <div
          ref={bodyReveal.ref}
          className={`lg:col-span-8 space-y-10 reveal-item ${
            bodyReveal.visible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '90ms' }}
        >
          <div className="space-y-5 max-w-[66ch]">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? 'text-lg md:text-[21px] leading-[1.55] font-medium text-[#141413] dark:text-[#F2F1EC]'
                    : 'text-[15px] md:text-base leading-[1.72] text-[#57534E] dark:text-[#A3A09A]'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-8 border-t border-[#E2DFD7] dark:border-[#242830] grid grid-cols-1 sm:grid-cols-3 gap-8">
            {FOCUS_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2.5">
                <span className="font-[var(--font-mono)] text-xs text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-[var(--font-display)] text-base font-semibold text-[#141413] dark:text-[#F2F1EC]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#57534E] dark:text-[#A3A09A]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
