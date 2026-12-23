export default function ResourceCard({ resource }) {
  if (!resource) return null;

  return (
    <article className="h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-card-lift ease-card-lift hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary">
      <div>
        <div className="flex items-center justify-between gap-gutter-sm mb-gutter-md">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            {resource.icon || "terminal"}
          </span>
          <span className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm uppercase">
            {resource.format || "code"}
          </span>
        </div>

        <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-gutter-xs">
          {resource.title}
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mb-gutter-md text-pretty">
          {resource.description}
        </p>

        {resource.toolsUsed && resource.toolsUsed.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-gutter-lg">
            {resource.toolsUsed.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>

      <a
        href={resource.actionUrl || "#"}
        className="inline-flex items-center justify-center w-full px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary transition-colors duration-state-change hover:opacity-85"
      >
        <span className="font-label text-label-md">Get</span>
      </a>
    </article>
  );
}
