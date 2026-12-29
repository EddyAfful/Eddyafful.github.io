import { SKILL_GROUPS, STRENGTHS } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function SkillsSection() {
  const headingReveal = useScrollReveal<HTMLDivElement>();
  const gridReveal = useScrollReveal<HTMLDivElement>();
  const strengthsReveal = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="skills"
      className="border-y border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF]/65 dark:bg-[#131518]/60"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 py-20 md:py-28">
        <div
          ref={headingReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#E2DFD7] dark:border-[#242830] reveal-item ${
            headingReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="space-y-3 max-w-xl">
            <p className="font-[var(--font-mono)] text-xs text-[#57534E] dark:text-[#A3A09A] tabular-nums">
              02 · Capabilities
            </p>
            <h2 className="font-[var(--font-display)] text-balance text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#141413] dark:text-[#F2F1EC]">
              Technical disciplines &amp; stack
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.65] text-[#57534E] dark:text-[#A3A09A]">
            A multidisciplinary toolset spanning responsive interfaces, API architecture, cross-platform mobile apps, and reliable data systems.
          </p>
        </div>

        {/* Disciplines 2x2 architectural layout separated by hairline dividers */}
        <div
          ref={gridReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-b border-[#E2DFD7] dark:border-[#242830] reveal-item ${
            gridReveal.visible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '80ms' }}
        >
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.index}
              className={`py-10 md:py-12 ${
                index % 2 === 0 ? 'md:pr-12 md:border-r md:border-[#E2DFD7] md:dark:border-[#242830]' : 'md:pl-12'
              } ${
                index >= 2 ? 'md:border-t md:border-[#E2DFD7] md:dark:border-[#242830]' : ''
              }`}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-[var(--font-mono)] text-xs text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                  {group.index}.
                </span>
                <h3 className="font-[var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#141413] dark:text-[#F2F1EC]">
                  {group.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-[1.65] text-[#57534E] dark:text-[#A3A09A] max-w-[50ch]">
                {group.summary}
              </p>

              <ul className="mt-7 space-y-4">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pt-3.5 border-t border-[#E2DFD7]/70 dark:border-[#242830]/75 first:border-t-0 first:pt-0"
                  >
                    <span className="sm:col-span-5 text-sm font-semibold text-[#141413] dark:text-[#F2F1EC]">
                      {item.name}
                    </span>
                    <span className="sm:col-span-7 text-sm leading-[1.58] text-[#57534E] dark:text-[#A3A09A]">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Deduplicated Professional Strengths */}
        <div
          ref={strengthsReveal.ref}
          className={`pt-12 md:pt-14 reveal-item ${
            strengthsReveal.visible ? 'is-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <p className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A] mb-7">
            Professional Strengths
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {STRENGTHS.map((strength) => (
              <div key={strength.index} className="space-y-2">
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#141413] dark:text-[#F2F1EC]">
                  {strength.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#57534E] dark:text-[#A3A09A]">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
