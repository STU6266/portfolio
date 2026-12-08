type ProjectVisibility = {
  id: string;
  data: { draft: boolean; featured: boolean; priority?: number };
};

export function getPublishedProjects<Project extends ProjectVisibility>(
  projects: readonly Project[],
) {
  return projects
    .filter(({ data }) => !data.draft)
    .sort(
      (first, second) =>
        (first.data.priority ?? Infinity) -
          (second.data.priority ?? Infinity) ||
        first.id.localeCompare(second.id, "en"),
    );
}

export function getFeaturedProjects<Project extends ProjectVisibility>(
  projects: readonly Project[],
) {
  return getPublishedProjects(projects).filter(({ data }) => data.featured);
}

export function findPublishedProject<Project extends ProjectVisibility>(
  projects: readonly Project[],
  id: string,
) {
  return projects.find((project) => project.id === id && !project.data.draft);
}

export function projectPath(id: string) {
  return `/work/${encodeURIComponent(id)}`;
}
