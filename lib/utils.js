import { projects } from "@/data/projects";

export function slugify(text) {
  if (!text) return "";
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) || null;
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getRelatedProjects(slugs = []) {
  if (!Array.isArray(slugs) || slugs.length === 0) return [];
  return projects.filter((project) => slugs.includes(project.slug));
}
