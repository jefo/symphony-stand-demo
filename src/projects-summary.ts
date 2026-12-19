import type { ProjectRecord } from './projects-api.ts';

export function formatProjectCount(projects: ProjectRecord[]): string {
  if (projects.length === 0) {
    return 'No projects';
  }

  if (projects.length === 1) {
    return '1 project';
  }

  return `${projects.length} projects`;
}
