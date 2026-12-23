import Link from "next/link";

export default function ProjectCard({ project }) {
  if (!project) return null;

  const tags = [...(project.aiTools || []), ...(project.techStack || [])].slice(0, 3);

  return (
    <article className="h-full flex flex-col justify-between rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden transition-transform duration-card-lift ease-card-lift hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
      <div>
        <div className="relative aspect-video bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
              terminal
            </span>
          </div>
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-label text-label-sm">{project.category}</span>
          </span>
        </div>
        <div className="p-gutter-lg">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-xs">
            {project.title}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {project.summary}
          </p>
        </div>
      </div>

      <footer className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-md">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        {project.liveDemoUrl ? (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between w-full px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-transparent text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
          >
            <span className="font-label text-label-md">
              {project.category === "Website"
                ? "Visit Website"
                : project.category === "Software"
                ? "View Project"
                : "View Workflow"}
            </span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              open_in_new
            </span>
          </a>
        ) : project.noDetails ? (
          <Link
            href="/#contact"
            className="inline-flex items-center justify-between w-full px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-transparent text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
          >
            <span className="font-label text-label-md">Get Workflow</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        ) : (
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center justify-between w-full px-4 py-2 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-transparent text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
          >
            <span className="font-label text-label-md">View Details</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        )}
      </footer>
    </article>
  );
}
