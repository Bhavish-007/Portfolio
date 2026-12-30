import type { ProjectCategory, ProjectItem } from '../data/portfolio';

export type ThemeMode = 'dark' | 'light';

/**
 * Filter projects by selected category. 'All' returns the original array order.
 */
export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

/**
 * Compute item counts per filter category for accessible tab labels.
 */
export function getCategoryCounts(
  projects: ProjectItem[],
  categories: ProjectCategory[]
): Record<ProjectCategory, number> {
  const counts = {} as Record<ProjectCategory, number>;
  for (const cat of categories) {
    counts[cat] = cat === 'All'
      ? projects.length
      : projects.filter((p) => p.category === cat).length;
  }
  return counts;
}

/**
 * Extract up to two uppercase initials for the replaceable portrait placeholder.
 */
export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

/**
 * Resolve stored theme string safely, defaulting to dark mode for this aesthetic.
 */
export function resolveInitialTheme(storedValue: string | null | undefined): ThemeMode {
  return storedValue === 'light' ? 'light' : 'dark';
}

/**
 * Toggle between dark and light theme modes.
 */
export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

/**
 * Determine whether the optional resume download button should be shown.
 * Prevents rendering broken or empty resume links.
 */
export function isResumeDownloadAvailable(resume: {
  enabled: boolean;
  url: string;
}): boolean {
  return Boolean(resume.enabled && resume.url.trim().length > 0);
}
