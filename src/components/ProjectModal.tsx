import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectLogo } from './ProjectLogo';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label="Close project preview"
        onClick={onClose}
        className="animate-modal-backdrop fixed inset-0 bg-black/65 backdrop-blur-sm cursor-pointer"
      />

      {/* Modal panel */}
      <div className="animate-modal-panel relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] text-[#141413] dark:text-[#F2F1EC] shadow-2xl">
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF]/95 dark:bg-[#131518]/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-2.5 text-xs text-[#57534E] dark:text-[#A3A09A] min-w-0">
            <span className="font-[var(--font-mono)] tabular-nums shrink-0">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.kindLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2DFD7] dark:border-[#242830] text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC] hover:border-[#141413]/40 dark:hover:border-[#F2F1EC]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Clean logo-first modal header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#E2DFD7] dark:border-[#242830] bg-[#F7F6F2]/75 dark:bg-[#0B0C0E]/60 px-6 py-8 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 min-w-0">
            <ProjectLogo project={project} size="modal" />
            <div className="space-y-2 min-w-0">
              <p className="text-xs text-[#57534E] dark:text-[#A3A09A]">
                {project.category} · {project.domain}
              </p>
              <h2
                id="project-modal-title"
                className="font-[var(--font-display)] text-balance text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-[#141413] dark:text-[#F2F1EC]"
              >
                {project.title}
              </h2>
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#141413] dark:bg-[#F2F1EC] px-5 py-2.5 text-sm font-medium text-[#F7F6F2] dark:text-[#0B0C0E] hover:bg-[#1D4ED8] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0C0E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
          >
            <span>Visit Live Site</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Details body */}
        <div className="p-6 md:p-8 space-y-8">
          <p className="text-[15px] md:text-base leading-[1.72] text-[#57534E] dark:text-[#A3A09A] max-w-[65ch]">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-[#E2DFD7] dark:border-[#242830]">
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A]">
                Engineering Focus
              </h3>
              <ul className="space-y-3">
                {project.engineeringFocus.map((point) => (
                  <li
                    key={point}
                    className="text-sm leading-[1.65] text-[#141413] dark:text-[#F2F1EC] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:h-[1.5px] before:w-2 before:bg-[#1D4ED8] dark:before:bg-[#60A5FA]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-5">
              <div className="space-y-2">
                <h3 className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A]">
                  Deliverables
                </h3>
                <p className="text-sm leading-[1.7] text-[#141413] dark:text-[#F2F1EC]">
                  {project.deliverables.join(' · ')}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-[#57534E] dark:text-[#A3A09A]">
                  Domain
                </h3>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[var(--font-mono)] text-xs text-[#1D4ED8] dark:text-[#60A5FA] hover:underline break-all"
                >
                  {project.domain}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
