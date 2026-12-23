"use client";

import { useState } from "react";
import { resources } from "@/data/resources";
import ResourceCard from "@/components/ResourceCard";

const resourceFilters = [
  { label: "All", value: "all" },
  { label: "Doc", value: "doc" },
  { label: "Code", value: "code" },
];

export default function ResourcesSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredResources =
    activeFilter === "all"
      ? resources
      : resources.filter((item) => item.format === activeFilter);

  return (
    <section
      id="resources"
      className="border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
        <div className="mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-sm">
            Resources
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            Curated engineering guides, production starter templates, and ready-to-import AI automation blueprints.
          </p>

          {/* Filter Bar */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm mt-gutter-lg"
            role="tablist"
            aria-label="Filter resources by format"
          >
            {resourceFilters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={
                    isActive
                      ? "px-4 py-1.5 rounded-full font-label text-label-md border border-light-primary dark:border-dark-primary bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary transition-colors duration-state-change"
                      : "px-4 py-1.5 rounded-full font-label text-label-md border border-light-outline-variant dark:border-dark-outline-variant bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
                  }
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredResources.map((resource) => (
              <ResourceCard key={resource.title} resource={resource} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No resources in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
