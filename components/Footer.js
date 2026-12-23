export default function Footer() {
  return (
    <footer className="w-full border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <div className="space-y-1">
          <p className="font-headline text-label-md text-light-on-surface dark:text-dark-on-surface">
            Software Engineer | Full-Stack &amp; AI Automation
          </p>
          <p>Based in Palanpur, Gujarat, India</p>
          <p className="font-label text-label-sm">© 2026 Arman Dhuka</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-md">
          <a
            href="https://github.com/armandhuka"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/arman-dhuka/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/DhukaArman?t=1xy4SLQiyLWhYshe3pYo-A&s=09"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            X
          </a>
          <a
            href="tel:+919265350594"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            +91 9265350594
          </a>
          <a
            href="mailto:dhukaarmanumar@gmail.com"
            className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change ease-state-change"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
