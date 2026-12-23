import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://armandhuka.dev";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arman Dhuka — Software Engineer | Full-Stack & AI Automation",
    template: "%s | Arman Dhuka",
  },
  description:
    "Portfolio of Arman Dhuka, a Software Engineer specializing in Full-Stack Web Development, SaaS platforms, Voice & Autonomous AI Agents, and n8n Business Automation based in Palanpur, Gujarat, India.",
  keywords: [
    "Arman Dhuka",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Automation Engineer",
    "AI Agents",
    "Voice AI",
    "Next.js Developer",
    "React",
    "PHP",
    "Laravel",
    "Node.js",
    "FastAPI",
    "Flask",
    "BullMQ",
    "Prisma ORM",
    "PostgreSQL",
    "Supabase",
    "n8n Automation",
    "LangGraph",
    "Hermes AI Agent",
    "OpenClaw",
    "Retell AI",
    "Vapi",
    "Dograh",
    "SaaS Development",
    "Palanpur",
    "Gujarat",
    "India",
  ],
  authors: [{ name: "Arman Dhuka", url: siteUrl }],
  creator: "Arman Dhuka",
  publisher: "Arman Dhuka",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Arman Dhuka",
    title: "Arman Dhuka — Software Engineer | Full-Stack & AI Automation",
    description:
      "Production web applications, multi-tenant SaaS platforms, autonomous & voice AI agents, and resilient n8n automation workflows.",
    images: [
      {
        url: "/icon.jpg",
        width: 512,
        height: 512,
        alt: "Arman Dhuka — Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@DhukaArman",
    title: "Arman Dhuka — Software Engineer | Full-Stack & AI Automation",
    description:
      "Full-Stack Software Engineer & AI Automation specialist based in Palanpur, Gujarat, India.",
    images: ["/icon.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Arman Dhuka",
      alternateName: ["Arman", "arman.dev"],
      jobTitle: "Software Engineer — Full-Stack & AI Automation",
      description:
        "Software Engineer specializing in Full-Stack Web Development (Next.js, React, PHP, Laravel, Node.js, FastAPI, Flask), Voice & Autonomous AI Agents (LangGraph, Hermes AI Agent, OpenClaw, Retell AI, Vapi, Dograh), and n8n Business Automation.",
      url: siteUrl,
      image: `${siteUrl}/icon.jpg`,
      email: "mailto:dhukaarmanumar@gmail.com",
      telephone: "+919265350594",
      sameAs: [
        "https://www.linkedin.com/in/arman-dhuka/",
        "https://x.com/DhukaArman?t=1xy4SLQiyLWhYshe3pYo-A&s=09",
        "https://github.com/armandhuka",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Palanpur",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Shoolini University",
      },
      worksFor: {
        "@type": "Organization",
        name: "SoloBuild AI",
      },
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "PHP",
        "Laravel",
        "Node.js",
        "FastAPI",
        "Flask",
        "PostgreSQL",
        "Supabase",
        "Redis",
        "BullMQ",
        "Prisma ORM",
        "LangGraph",
        "n8n",
        "AI Agents",
        "Voice AI",
        "Hermes AI Agent",
        "OpenClaw",
        "Retell AI",
        "Vapi",
        "Dograh",
        "RAG Pipelines",
        "SaaS Architecture",
        "Business Process Automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Arman Dhuka — Software Engineer Portfolio",
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Arman Dhuka — Software Engineer | Full-Stack & AI Automation",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#services`,
      name: "Full-Stack Development & AI Automation Services",
      provider: { "@id": `${siteUrl}/#person` },
      areaServed: "Worldwide",
      serviceType: [
        "Web & SaaS Application Development",
        "Autonomous AI Agents & Voice AI Systems",
        "n8n Business & Compliance Workflow Automation",
        "Data Pipelines & Analytics Dashboards",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Arman Dhuka?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Arman Dhuka is a Software Engineer specializing in Full-Stack Web Development and AI Automation, based in Palanpur, Gujarat, India. He is the Founder & Full-Stack AI Engineer at SoloBuild AI and a Software & Automation Engineer at Orcamind.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies and AI platforms does Arman Dhuka work with?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Arman builds with React, Next.js, TypeScript, Tailwind CSS, PHP, Laravel, Node.js, FastAPI, Flask, PostgreSQL, Supabase, Redis, BullMQ, Prisma ORM, Python, LangGraph, n8n, Make, OpenAI GPT-4o, Anthropic Claude, Gemini, Hermes AI Agent, OpenClaw, Retell AI, Vapi, Dograh, and Docker.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of software, websites, and automations has Arman Dhuka built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Arman has built production websites (Dunamis Agro, GrockTool, Doctor Riyaz 3D Anatomy Atlas, Guru Motors), industry software (Kirana & Wholesale Offline ERP/POS, Pharma Distribution ERP, Cattle Breeding & AI Tracker PWA, Smart Trip Planner, SaaS Operations Dashboard), and deterministic/AI automations (Email Automation, GST/TDS/ROC Due Date Tracker, Client Onboarding, Document Collection & Reminders).",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact or hire Arman Dhuka?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can reach Arman Dhuka via email at dhukaarmanumar@gmail.com, by phone at +91 9265350594, or through LinkedIn (linkedin.com/in/arman-dhuka) and X (@DhukaArman).",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body antialiased selection:bg-light-primary selection:text-light-on-primary dark:selection:bg-dark-primary dark:selection:text-dark-on-primary min-h-screen flex flex-col overflow-x-hidden">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
