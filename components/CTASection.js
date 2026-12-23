export default function CTASection() {
  return (
    <section
      id="contact"
      className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
        <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="space-y-gutter-sm max-w-xl min-w-0 w-full">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Let&apos;s Build Something Together
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Looking for a Full-Stack &amp; AI Automation engineer for your product or workflow? Reach out directly via email or phone.
            </p>
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm pt-gutter-xs font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              <a
                href="mailto:dhukaarmanumar@gmail.com"
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 break-all"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  mail
                </span>
                <span>dhukaarmanumar@gmail.com</span>
              </a>
              <a
                href="tel:+919265350594"
                className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
              >
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  call
                </span>
                <span>+91 9265350594</span>
              </a>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md w-full lg:w-auto shrink-0">
            <a
              href="mailto:dhukaarmanumar@gmail.com"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border border-light-primary dark:border-dark-primary transition-colors duration-state-change ease-state-change hover:opacity-85 w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
              <span className="font-label text-label-lg">Email Me</span>
            </a>
            <a
              href="tel:+919265350594"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-transparent text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low w-full sm:w-auto"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-lg">Call Me</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
