const experiences = [
  {
    company: "SoloBuild AI",
    role: "Full-Stack AI Engineer",
    period: "Nov 2026 to Present",
    description:
      "Building and shipping production SaaS micro-products and custom AI agent automation systems for B2B clients using Next.js, Nest.js, LangGraph, AI, and n8n.",
    current: true,
  },
  {
    company: "Orcamind",
    role: "Software Engineer",
    period: "Apr 2026 to Present",
    description:
      "Engineered internal RAG knowledge pipelines, webhook-driven CRM sync workflows, and React analytics dashboards, reducing manual ops overhead by 65%.",
    current: false,
  },
];

const education = [
  {
    degree: "BCA (Bachelor of Computer Applications)",
    status: "Ongoing",
    institution: "Shoolini University",
    period: "2025 - Present",
  },
  {
    degree: "12th Grade - Commerce",
    status: null,
    institution: "Madinatul Ilm School",
    period: "2024-25",
  },
  {
    degree: "10th Grade",
    status: null,
    institution: "Madinatul Ilm School",
    period: "2022-23",
  },
];

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          {/* Experience Column */}
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-xl">
              Experience
            </h2>

            <div className="relative pl-5 sm:pl-6 border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xl">
              {experiences.map((item) => (
                <article key={`${item.company}-${item.period}`} className="relative">
                  <span
                    className={`absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-light-background dark:ring-dark-background ${
                      item.current
                        ? "bg-light-primary dark:bg-dark-primary"
                        : "border border-light-primary dark:border-dark-primary bg-light-background dark:bg-dark-background"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                      {item.company}
                    </h3>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {item.period}
                    </span>
                  </div>
                  <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface mt-0.5 mb-gutter-sm">
                    {item.role}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-gutter-xl">
              Education
            </h2>

            <div className="border-y border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {education.map((item) => (
                <article
                  key={`${item.degree}-${item.period}`}
                  className="py-gutter-lg flex items-center justify-between gap-gutter-md"
                >
                  <div className="min-w-0">
                    <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface text-balance">
                      {item.degree}
                    </h3>
                    {item.status ? (
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {item.status}
                      </span>
                    ) : null}
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1.5">
                      {item.institution}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    {item.period}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
