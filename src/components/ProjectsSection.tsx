import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProjectLogo } from './ProjectLogo';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const headingReveal = useScrollReveal<HTMLDivElement>();

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1200px] px-6 md:px-10 py-20 md:py-28"
    >
      <div
        ref={headingReveal.ref}
        className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 reveal-item ${
          headingReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="space-y-3 max-w-xl">
          <p className="font-[var(--font-mono)] text-xs text-[#57534E] dark:text-[#A3A09A] tabular-nums">
            03 · Selected Work
          </p>
          <h2 className="font-[var(--font-display)] text-balance text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#141413] dark:text-[#F2F1EC]">
            Production platforms &amp; web systems
          </h2>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EFECE6] dark:bg-[#131518] p-1 border border-[#E2DFD7] dark:border-[#242830] self-start lg:self-auto"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-[background-color,color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA] ${
                  isActive
                    ? 'bg-[#FFFFFF] dark:bg-[#242830] text-[#141413] dark:text-[#F2F1EC] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A3A09A] hover:text-[#141413] dark:hover:text-[#F2F1EC]'
                }`}
              >
                <span>{category === 'All' ? 'All Work' : category}</span>
                <span className="font-[var(--font-mono)] text-[11px] opacity-60 tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp 2-column logo-led editorial grid */}
      <div
        key={activeCategory}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {filteredProjects.map((project, idx) => (
          <article
            key={project.id}
            style={{ animationDelay: `${idx * 55}ms` }}
            className="animate-card-settle group flex flex-col rounded-2xl border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#131518] transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#1D4ED8]/45 dark:hover:border-[#60A5FA]/45 hover:-translate-y-0.5 overflow-hidden"
          >
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-7 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] dark:focus-visible:ring-[#60A5FA]"
            >
              {/* Logo lockup + index metadata */}
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-5">
                  <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                    <ProjectLogo project={project} size="card" />
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#57534E] dark:text-[#A3A09A] pt-1 text-right">
                    <span className="hidden sm:inline">{project.kindLabel}</span>
                    <span className="hidden sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-[var(--font-mono)] tabular-nums">
                      {project.index}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="sm:hidden text-xs text-[#57534E] dark:text-[#A3A09A]">
                    {project.kindLabel}
                  </p>
                  <h3 className="font-[var(--font-display)] text-xl md:text-[22px] font-semibold tracking-[-0.025em] text-[#141413] dark:text-[#F2F1EC] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-sm leading-[1.68] text-[#57534E] dark:text-[#A3A09A]">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Clean unboxed footer row */}
              <div className="flex items-center justify-between gap-4 pt-5 border-t border-[#E2DFD7]/80 dark:border-[#242830]/80">
                <span className="truncate font-[var(--font-mono)] text-xs text-[#57534E] dark:text-[#A3A09A]">
                  {project.domain}
                </span>

                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#141413] dark:text-[#F2F1EC] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors">
                  <span>Inspect Project</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
