import HeroSection from "@/components/HeroSection";
import SkillsGrid from "@/components/SkillsGrid";
import FeaturedProjects from "@/components/FeaturedProjects";
// import ResourcesSection from "@/components/ResourcesSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import CTASection from "@/components/CTASection";

const buildCapabilities = [
  {
    icon: "layers",
    title: "Web & SaaS Applications",
    description:
      "Multi-tenant platforms with auth, Stripe billing, role permissions, and sub-second page loads.",
  },
  {
    icon: "account_tree",
    title: "AI Agents & Automation",
    description:
      "Autonomous workflows connecting LLMs, CRMs, and internal APIs with deterministic fallbacks.",
  },
  {
    icon: "analytics",
    title: "Data & Analytics Tools",
    description:
      "ETL pipelines, vector search indexes, and real-time operational telemetry dashboards.",
  },
  {
    icon: "rocket_launch",
    title: "End-to-End Products",
    description:
      "From system architecture and UI design to containerized cloud deployment and monitoring.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* About Section */}
      <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
            <div className="md:col-span-7 min-w-0 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                About Me
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                I bridge traditional full-stack software engineering with applied AI systems. Rather than treating AI as a wrapper, I design deterministic backends, clean frontend interfaces, and fault-tolerant agent pipelines that plug directly into real business operations.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                From early-stage SaaS MVPs to enterprise n8n and LangGraph orchestration, my work prioritizes speed, observability, and maintainable code.
              </p>
            </div>
            <div className="md:col-span-5">
              <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low p-gutter-xl flex items-center justify-center">
                <svg
                  viewBox="0 0 280 180"
                  className="w-full max-w-[260px] h-auto text-light-on-surface dark:text-dark-on-surface"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  aria-label="Minimal geometric system architecture illustration"
                >
                  <rect x="16" y="20" width="76" height="44" rx="4" />
                  <rect x="188" y="20" width="76" height="44" rx="4" />
                  <rect x="102" y="112" width="76" height="48" rx="4" />
                  <path d="M92 42 H188" strokeDasharray="4 4" />
                  <path d="M54 64 V88 H140 V112" />
                  <path d="M226 64 V88 H140 V112" />
                  <circle cx="54" cy="42" r="5" fill="currentColor" />
                  <circle cx="226" cy="42" r="5" />
                  <circle cx="140" cy="136" r="6" fill="currentColor" />
                  <line x1="116" y1="126" x2="164" y2="126" strokeOpacity="0.4" />
                  <line x1="116" y1="148" x2="150" y2="148" strokeOpacity="0.4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsGrid />

      {/* What I Build Section */}
      <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
          <div className="mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              What I Build
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {buildCapabilities.map((item) => (
              <article
                key={item.title}
                className="h-full p-gutter-lg rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface transition-transform duration-card-lift ease-card-lift hover:-translate-y-0.5 hover:border-light-primary dark:hover:border-dark-primary"
              >
                <span className="material-symbols-outlined text-[24px] mb-gutter-md block" aria-hidden="true">
                  {item.icon}
                </span>
                <h3 className="font-headline text-headline-sm mb-gutter-sm">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section (with Category Filter) */}
      <FeaturedProjects />

      {/* Experience & Education Section */}
      <ExperienceTimeline />

      {/* Resources Section (with All / Doc / Code Filter) */}
      {/* <ResourcesSection /> */}

      <CTASection />
    </>
  );
}
