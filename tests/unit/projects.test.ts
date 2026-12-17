import { describe, expect, it } from "vitest";
import {
  findPublishedProject,
  getFeaturedProjects,
  getPublishedProjects,
  projectPath,
} from "../../src/lib/projects";

const projects = Object.freeze([
  { id: "second", data: { draft: false, featured: true, priority: 2 } },
  { id: "draft", data: { draft: true, featured: true, priority: 1 } },
  { id: "missing-b", data: { draft: false, featured: true } },
  { id: "first-b", data: { draft: false, featured: true, priority: 1 } },
  { id: "additional", data: { draft: false, featured: false, priority: 3 } },
  { id: "first-a", data: { draft: false, featured: true, priority: 1 } },
  { id: "missing-a", data: { draft: false, featured: false } },
]);

describe("project publishing", () => {
  it("excludes drafts from the published and featured lists", () => {
    expect(getPublishedProjects(projects).map(({ id }) => id)).not.toContain(
      "draft",
    );
    expect(getFeaturedProjects(projects).map(({ id }) => id)).not.toContain(
      "draft",
    );
  });

  it("keeps only published featured projects in the featured list", () => {
    expect(getFeaturedProjects(projects).map(({ id }) => id)).toEqual([
      "first-a",
      "first-b",
      "second",
      "missing-b",
    ]);
  });

  it("breaks equal priorities by ID and places projects without priorities last", () => {
    expect(getPublishedProjects(projects).map(({ id }) => id)).toEqual([
      "first-a",
      "first-b",
      "second",
      "additional",
      "missing-a",
      "missing-b",
    ]);
  });

  it("orders the results without changing the source order or metadata", () => {
    const original = structuredClone(projects);
    getPublishedProjects(projects);
    getFeaturedProjects(projects);
    expect(projects).toEqual(original);
  });

  it("resolves current focus only when the configured ID is published", () => {
    expect(findPublishedProject(projects, "second")).toBe(projects[0]);
    expect(findPublishedProject(projects, "additional")?.id).toBe("additional");
    expect(findPublishedProject(projects, "draft")).toBeUndefined();
    expect(findPublishedProject(projects, "missing")).toBeUndefined();
  });

  it("uses the entry ID as a single URL segment", () => {
    expect(projectPath("ai-workflow-manager")).toBe(
      "/work/ai-workflow-manager",
    );
    expect(projectPath("demo #1")).toBe("/work/demo%20%231");
  });
});
