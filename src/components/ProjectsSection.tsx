import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_DATA,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { filterProjects, getCategoryCounts } from '../utils/portfolioUtils';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

export function ProjectsSection() {
  const { projects, projectCategories } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const counts = useMemo(
    () => getCategoryCounts(projects, projectCategories),
    [projects, projectCategories]
  );

  const visibleProjects = useMemo(
    () => filterProjects(projects, activeCategory),
    [projects, activeCategory]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
            >
              Selected builds and product concepts
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
              Filter by area and select any card to inspect the problem focus and technologies involved.
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.03] p-1 self-start lg:self-auto"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-lg bg-blue-700 dark:bg-blue-600"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`font-mono-num text-[11px] ${
                        isActive
                          ? 'text-blue-100'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {counts[category]}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Bento Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11141B] p-12 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              No projects match this filter right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 dark:border-white/15 px-4 text-sm font-medium text-slate-900 dark:text-slate-100"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div
            data-testid="projects-grid"
            className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project, index) => {
              const isWide =
                activeCategory === 'All' && project.featured && index === 0;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className={`glass-card card-hover-accent group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.08] hover:-translate-y-0.5 ${
                    isWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details for ${project.title}`}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-offset-[-2px]"
                  >
                    <ProjectVisual
                      project={project}
                      className={`w-full ${
                        isWide
                          ? 'aspect-[16/9] md:h-[290px] md:aspect-auto'
                          : activeCategory === 'All' && index === 1
                          ? 'aspect-[4/3] md:h-[290px] md:aspect-auto'
                          : 'aspect-[4/3]'
                      }`}
                    />

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        <span>{project.domain}</span>
                      </p>

                      <div className="mt-2 flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.shortDescription}
                      </p>

                      <p className="mt-5 border-t border-slate-200/80 dark:border-white/8 pt-4 text-xs text-slate-500 dark:text-slate-400">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
