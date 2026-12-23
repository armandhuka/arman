"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const categories = [
  { label: "All", value: "all" },
  { label: "Website", value: "Website" },
  { label: "Software", value: "Software" },
  { label: "Automation", value: "Automation" },
];

export default function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
        <div className="mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-sm">
            Projects
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Production web apps, SaaS tools, and autonomous AI automations with full technical breakdowns, architecture notes, and source code.
          </p>

          {/* Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm mt-gutter-lg"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.value)}
                  className={
                    isActive
                      ? "px-4 py-1.5 rounded-full font-label text-label-md border border-light-primary dark:border-dark-primary bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors duration-state-change"
                      : "px-4 py-1.5 rounded-full font-label text-label-md border border-light-outline-variant dark:border-dark-outline-variant bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No projects in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
