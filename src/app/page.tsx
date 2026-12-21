import type { Metadata } from "next";
import { About } from "@/components/about";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { Skills } from "@/components/skills";
import { TechMarquee } from "@/components/tech-marquee";
import { siteConfig, socialLinks } from "@/content/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

function buildJsonLd() {
  const person = {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: `mailto:${siteConfig.email}`,
    jobTitle: "Full Stack Developer & AI/LLM Enthusiast",
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhopal",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "All Saint's College of Technology, Bhopal",
    },
    knowsAbout: [
      "Full Stack Development",
      "Large Language Models",
      "LLM Training Workflows",
      "AI Model Evaluation",
      "Java",
      "Python",
      "SQL",
      "C++",
      "React.js",
    ],
    sameAs: [socialLinks.github, socialLinks.linkedin],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: "Masih Uddin — Portfolio",
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": `${siteConfig.url}/#person` },
  };

  return JSON.stringify({ "@context": "https://schema.org", "@graph": [person, website] }).replace(
    /</g,
    "\\u003c",
  );
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: buildJsonLd() }} />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <ProjectsShowcase />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
