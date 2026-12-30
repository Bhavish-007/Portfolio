import { useState } from 'react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  if (project.imageUrl && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#0E1117] ${className}`}>
        <img
          src={project.imageUrl}
          alt={project.imageAlt ?? `${project.title} preview visual`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  if (project.customVisual === 'skillbarter') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#0E121A] ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(59,130,246,0.2),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(139,92,246,0.22),transparent_60%)]" />
        <svg viewBox="0 0 360 220" className="relative h-full w-full max-w-[360px] p-6" fill="none">
          <path
            d="M78 110 C130 52, 230 52, 282 110"
            stroke="rgba(96,165,250,0.65)"
            strokeWidth="1.5"
          />
          <path
            d="M282 110 C230 168, 130 168, 78 110"
            stroke="rgba(167,139,250,0.65)"
            strokeWidth="1.5"
          />
          <circle cx="78" cy="110" r="24" fill="rgba(17,24,39,0.9)" stroke="rgba(96,165,250,0.8)" strokeWidth="1.5" />
          <circle cx="180" cy="110" r="14" fill="rgba(59,130,246,0.2)" stroke="rgba(147,197,253,0.7)" strokeWidth="1.2" />
          <circle cx="282" cy="110" r="24" fill="rgba(17,24,39,0.9)" stroke="rgba(167,139,250,0.8)" strokeWidth="1.5" />
          <line x1="102" y1="110" x2="166" y2="110" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
          <line x1="194" y1="110" x2="258" y2="110" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        </svg>
      </div>
    );
  }

  if (project.customVisual === 'student-mgmt') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#0E121A] ${className}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(59,130,246,0.18),transparent_60%),radial-gradient(circle_at_20%_85%,rgba(139,92,246,0.15),transparent_55%)]" />
        <div className="relative w-full max-w-[260px] space-y-2.5 px-6">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-500/70" />
                <span
                  className="h-2 rounded-full bg-slate-300/45"
                  style={{ width: `${row === 1 ? 76 : row === 2 ? 96 : 84}px` }}
                />
              </div>
              <span className="h-2 w-10 rounded-full bg-violet-400/35" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Universal zero-broken-image fallback
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#10141D] ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.16),transparent_65%)]" />
      <span className="relative font-display text-lg font-semibold text-slate-200">
        {project.title}
      </span>
    </div>
  );
}
