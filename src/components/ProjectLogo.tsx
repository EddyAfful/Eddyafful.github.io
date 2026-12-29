import { useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectLogoProps {
  project: ProjectItem;
  size?: 'card' | 'modal';
}

export function ProjectLogo({ project, size = 'card' }: ProjectLogoProps) {
  const [failed, setFailed] = useState(false);

  const stageHeight = size === 'modal' ? 'h-24 w-24 sm:h-28 sm:w-28' : 'h-16 w-16';
  const wideStage = size === 'modal' ? 'h-20 px-6 min-w-[200px]' : 'h-16 px-4 min-w-[148px] max-w-[176px]';

  // Crisp architectural monogram fallback for ICMS or any failed image load
  if (project.logoTreatment === 'monogram-icms' || !project.logo || failed) {
    return (
      <div
        className={`${stageHeight} shrink-0 rounded-xl border border-[#E2DFD7] dark:border-[#242830] bg-[#141413] dark:bg-[#F2F1EC] flex flex-col items-center justify-center select-none`}
        aria-label={project.logoAlt}
      >
        <span
          className={`font-[var(--font-display)] font-bold tracking-[-0.04em] text-[#F7F6F2] dark:text-[#0B0C0E] leading-none ${
            size === 'modal' ? 'text-2xl sm:text-3xl' : 'text-lg'
          }`}
        >
          {project.id === 'icms' ? 'ICMS' : project.shortTitle.slice(0, 3).toUpperCase()}
        </span>
      </div>
    );
  }

  if (project.logoTreatment === 'circle') {
    return (
      <div
        className={`${stageHeight} shrink-0 rounded-full overflow-hidden flex items-center justify-center`}
      >
        <img
          src={project.logo}
          alt={project.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (project.logoTreatment === 'teal-plate') {
    return (
      <div
        className={`${stageHeight} shrink-0 rounded-xl overflow-hidden bg-[#0587A3] border border-[#0587A3]/20 flex items-center justify-center`}
      >
        <img
          src={project.logo}
          alt={project.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (project.logoTreatment === 'white-wide') {
    return (
      <div
        className={`${wideStage} shrink-0 rounded-xl border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] flex items-center justify-center`}
      >
        <img
          src={project.logo}
          alt={project.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (project.logoTreatment === 'theme-swap' && project.logoDark) {
    return (
      <div
        className={`${stageHeight} shrink-0 rounded-xl border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] dark:bg-[#1A1D21] p-2 flex items-center justify-center`}
      >
        <img
          src={project.logo}
          alt={project.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain block dark:hidden"
        />
        <img
          src={project.logoDark}
          alt={project.logoAlt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain hidden dark:block"
        />
      </div>
    );
  }

  // Default: white-square (Murange tri-chevron & BNR globe/chart)
  return (
    <div
      className={`${stageHeight} shrink-0 rounded-xl border border-[#E2DFD7] dark:border-[#242830] bg-[#FFFFFF] p-1.5 flex items-center justify-center`}
    >
      <img
        src={project.logo}
        alt={project.logoAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
