import type { ProjectRecord } from './projects-api.ts';

export function renderProjectsListHtml(projects: ProjectRecord[]): string {
  if (projects.length === 0) {
    return '<section class="projects-list"><p class="projects-empty">No projects yet</p></section>';
  }

  const items = projects
    .map((p) => `<li data-slug="${p.slug}"><strong>${p.title}</strong></li>`)
    .join('');
  return `<section class="projects-list"><ul>${items}</ul></section>`;
}
