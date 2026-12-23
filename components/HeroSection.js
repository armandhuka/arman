export default function HeroSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 min-w-0 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-start sm:items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span className="material-symbols-outlined text-[16px] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true">
              location_on
            </span>
            <span className="font-label text-label-md">
              Palanpur, Gujarat · Available for freelance &amp; full-time roles
            </span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance break-words">
            Hi, I&apos;m Arman Dhuka.
            <br />
            Software Engineer | Full-Stack &amp; AI Automation
          </h1>
          <p className="font-body text-base sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            I architect production web applications, multi-tenant SaaS platforms, autonomous AI agents, and resilient automation workflows that eliminate manual bottlenecks.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary transition-colors duration-state-change ease-state-change hover:opacity-85 w-full sm:w-auto"
            >
              <span className="font-label text-label-lg">View Projects</span>
            </a>

            <a
              href="#resources"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-transparent text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low w-full sm:w-auto"
            >
              <span className="font-label text-label-lg">Explore Resources</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-transparent text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low w-full sm:w-auto"
            >
              <span className="font-label text-label-lg">Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 w-full">
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden">
            <div className="px-gutter-md py-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline dark:border-dark-outline" />
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline dark:border-dark-outline" />
                <span className="w-2.5 h-2.5 rounded-full border border-light-outline dark:border-dark-outline" />
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                agent_pipeline.ts
              </span>
            </div>
            <div className="p-gutter-md sm:p-gutter-lg font-headline text-xs sm:text-body-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface overflow-x-auto max-w-full">
              <pre className="m-0">
                <code>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {"// Autonomous workflow engine"}
                  </span>
                  {"\n"}
                  {`const engineer = {
  focus: ["Full-Stack", "AI Agents"],
  stack: ["Next.js", "Python", "n8n"],
  uptime: "99.94%",
  status: "shipping"
};

await deployWorkflow({
  trigger: "webhook.event",
  model: "claude-3.5-sonnet",
  verify: true
});`}
                  <span className="inline-block w-2 h-4 bg-light-primary dark:bg-dark-primary align-middle ml-1 cursor-blink" />
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
