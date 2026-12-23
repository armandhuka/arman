import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getProjectBySlug, getRelatedProjects } from "@/lib/utils";
import ProjectCard from "@/components/ProjectCard";

export function generateStaticParams() {
  return projects
    .filter((project) => !project.noDetails)
    .map((project) => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Arman Dhuka" };
  }
  return {
    title: `${project.title} — Project Detail | Arman Dhuka`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.noDetails) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.relatedSlugs);

  return (
    <>
      {/* Header Section */}
      <section className="max-w-6xl mx-auto px-page-margin pt-section pb-gutter-xl">
        <div className="mb-gutter-lg">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Projects</span>
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-md mb-gutter-xl">
          <div>
            <span className="inline-flex items-center px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-label text-label-sm">{project.category}</span>
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            {project.summary}
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={project.liveDemoUrl || "#"}
              target={project.liveDemoUrl ? "_blank" : undefined}
              rel={project.liveDemoUrl ? "noopener noreferrer" : undefined}
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-transparent text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                open_in_new
              </span>
              <span className="font-label text-label-lg">Live Demo</span>
            </a>

            <a
              href="#buy-project"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary transition-colors duration-state-change ease-state-change hover:opacity-85"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                code
              </span>
              <span className="font-label text-label-lg">
                Buy Source Code{project.price ? ` (${project.price})` : ""}
              </span>
            </a>
          </div>
        </div>

        {/* Large Cover Mockup */}
        <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container overflow-hidden aspect-video flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-light-on-surface-variant dark:text-dark-on-surface-variant px-6 text-center">
            <span className="material-symbols-outlined text-[48px]" aria-hidden="true">
              terminal
            </span>
            <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {project.title}
            </p>
            <p className="font-label text-label-sm">
              {[...(project.aiTools || []), ...(project.techStack || [])].join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-section">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <div className="flex items-center gap-gutter-sm mb-gutter-md">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  report_problem
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  The Problem
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {project.problem}
              </p>
            </article>

            <article className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
              <div className="flex items-center gap-gutter-sm mb-gutter-md">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  check_circle
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  The Solution
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {project.solution}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Features & Stack */}
      <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin py-section">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            <div className="md:col-span-7">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-lg">
                Key Features
              </h2>
              <ul className="space-y-gutter-md">
                {(project.features || []).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-gutter-sm p-gutter-md rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface"
                  >
                    <span
                      className="material-symbols-outlined text-[20px] mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      done
                    </span>
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 flex flex-col gap-gutter-lg">
              <div className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-md">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-gutter-sm">
                  {(project.techStack || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-md">
                  AI &amp; Automation Tools
                </h3>
                <div className="flex flex-wrap gap-gutter-sm">
                  {(project.aiTools || []).map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buy Source Code CTA */}
      <section
        id="buy-project"
        className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
      >
        <div className="max-w-6xl mx-auto px-page-margin py-section">
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="space-y-gutter-sm max-w-xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Get the Full Source Code
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Includes complete repository, environment setup guide, and architecture notes for {project.title}.
              </p>
            </div>
            <div className="flex items-center gap-gutter-md">
              {project.price && (
                <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {project.price}
                </span>
              )}
              <a
                href={project.codePriceUrl || "#contact"}
                className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary transition-colors duration-state-change ease-state-change hover:opacity-85"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  code
                </span>
                <span className="font-label text-label-lg">Buy Source Code</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="max-w-6xl mx-auto px-page-margin py-section">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-xl">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {relatedProjects.map((related) => (
                <ProjectCard key={related.slug} project={related} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
