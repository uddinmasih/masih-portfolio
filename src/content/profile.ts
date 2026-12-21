/**
 * Single source of truth for personal details, links, and SEO metadata.
 * Update values here and every section, metadata tag, and the sitemap follow.
 */

const DEFAULT_SITE_URL = "https://masihuddin.dev";

/**
 * Turns a configured site URL into a valid absolute origin.
 * Accepts bare domains (e.g. "example.com") by assuming https://, strips
 * trailing slashes, and falls back to the default when the value can't be parsed,
 * so a misconfigured environment variable can never break the build.
 */
function resolveSiteUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_SITE_URL;
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return DEFAULT_SITE_URL;
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const siteConfig = {
  name: "Masih Uddin",
  shortName: "Masih",
  initials: "MU",
  role: "Full Stack Developer & AI/LLM Enthusiast",
  headline: "I build full-stack software and evaluate AI models.",
  tagline: "Driven by Curiosity. Built with Code. Exploring the Future of AI.",
  location: "Bhopal, Madhya Pradesh, India",
  locationShort: "Bhopal, India",
  availability: "Open to internships, freelance & collaborations",
  email: "uddinmasih882@gmail.com",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  resumePath: "/Masih-Uddin-Resume.pdf",
  description:
    "Explore the portfolio of Masih Uddin, a Computer Science Engineering student, Full Stack Developer, and AI enthusiast with hands-on experience in LLM training workflows and software development.",
  keywords: [
    "Masih Uddin",
    "Full Stack Developer",
    "AI Enthusiast",
    "LLM Training",
    "AI Model Evaluation",
    "Computer Science Engineering",
    "Bhopal",
    "Portfolio",
    "Java Developer",
    "Python Developer",
  ],
} as const;

export const socialLinks = {
  github: "https://github.com/uddinmasih",
  linkedin: "https://www.linkedin.com/in/masih-uddin-3212393b3",
  /**
   * TODO(verify): replace with the verified HackerRank profile URL
   * (e.g. https://www.hackerrank.com/profile/<handle>). No handle could be
   * verified from the supplied materials, so this intentionally points to
   * the HackerRank home page rather than inventing a profile URL.
   */
  hackerrank: "https://www.hackerrank.com/",
} as const;

export const navItems = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Achievements", href: "/#achievements", id: "achievements" },
  { label: "Contact", href: "/#contact", id: "contact" },
] as const;
