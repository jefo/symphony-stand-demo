export interface ProjectRecord {
  id: string;
  slug: string;
  title: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  status: number;
  body: T;
}

export class ProjectsStore {
  private projects: ProjectRecord[] = [];

  list(): ProjectRecord[] {
    return [...this.projects];
  }

  createProject(input: { title: string; slug: string }): ApiResponse<ProjectRecord | { error: string }> {
    if (input.title.trim().length === 0) {
      return { status: 400, body: { error: 'Project title is required.' } };
    }

    if (this.projects.some((project) => project.slug === input.slug)) {
      return { status: 409, body: { error: 'A project with this slug already exists.' } };
    }

    const record: ProjectRecord = {
      id: `prj_${this.projects.length + 1}`,
      slug: input.slug,
      title: input.title,
      createdAt: new Date().toISOString(),
    };
    this.projects.push(record);
    return { status: 201, body: record };
  }
}
