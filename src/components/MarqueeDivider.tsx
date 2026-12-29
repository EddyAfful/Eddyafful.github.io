import { MARQUEE_ITEMS } from '../data/portfolio';

export function MarqueeDivider() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Engineering disciplines"
      className="marquee-shell overflow-hidden border-y border-[#E2DFD7] dark:border-[#242830] bg-[#EFECE6]/55 dark:bg-[#131518]/65 py-4"
    >
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 pr-8 text-sm font-medium text-[#57534E] dark:text-[#A3A09A] whitespace-nowrap"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="text-[#1D4ED8]/60 dark:text-[#60A5FA]/60"
            >
              ·
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
