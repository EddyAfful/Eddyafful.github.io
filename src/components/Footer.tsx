import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2DFD7] dark:border-[#242830] bg-[#F7F6F2] dark:bg-[#0B0C0E]">
      <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-6 md:px-10 py-8">
        <p className="text-sm text-[#57534E] dark:text-[#A3A09A]">
          © {year} {PROFILE.name} ({PROFILE.handle})
        </p>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#57534E] dark:text-[#A3A09A]">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-[#141413] dark:hover:text-[#F2F1EC] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-[#141413] dark:hover:text-[#F2F1EC] transition-colors whitespace-nowrap"
          >
            X / Twitter
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#141413] dark:text-[#F2F1EC] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
