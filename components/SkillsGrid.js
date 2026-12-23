const skillCategories = [
  {
    title: "Frontend",
    icon: "web",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "PHP", "Laravel"],
    spanClass: "",
  },
  {
    title: "Backend & Databases",
    icon: "dns",
    skills: ["Node.js", "FastAPI", "Flask", "PostgreSQL", "Supabase", "Redis", "BullMQ", "Prisma ORM"],
    spanClass: "",
  },
  {
    title: "Data & ML",
    icon: "query_stats",
    skills: ["Python", "Pandas", "pgvector", "Embeddings", "RAG Pipelines"],
    spanClass: "",
  },
  {
    title: "AI Agents & Automation",
    icon: "smart_toy",
    skills: ["LangGraph", "n8n", "Make", "Tool Calling", "Webhooks"],
    spanClass: "",
  },
  {
    title: "AI Tools & Platforms",
    icon: "hub",
    skills: [
      "OpenAI GPT-4o",
      "Anthropic Claude",
      "Gemini",
      "Vercel AI SDK",
      "Pinecone",
      "Docker",
      "Hermes AI Agent",
      "OpenClaw",
      "Retell AI",
      "Vapi",
      "Dograh",
    ],
    spanClass: "md:col-span-2 lg:col-span-2",
  },
];

export default function SkillsGrid() {
  return (
    <section className="border-t border-light-outline-variant dark:border-dark-outline-variant">
      <div className="max-w-6xl mx-auto px-4 sm:px-page-margin py-12 sm:py-section">
        <div className="mb-gutter-xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            What I Work With
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className={`h-full flex flex-col justify-between p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant ${category.spanClass}`}
            >
              <div>
                <header className="flex items-center gap-gutter-sm mb-gutter-md">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {category.icon}
                  </span>
                  <h3 className="font-headline text-headline-sm">{category.title}</h3>
                </header>
                <div className="flex flex-wrap gap-gutter-sm">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
