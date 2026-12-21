/**
 * Single source of truth for personal details, links, and SEO metadata.
 * Update values here and every section, metadata tag, and the sitemap follow.
 */

export const siteConfig = {
  name: "Masih Uddin",
  shortName: "Masih",
  initials: "MU",
  role: "Full Stack Developer & AI/LLM Enthusiast",
  headline: "Building intelligent solutions through code & AI.",
  tagline: "Driven by Curiosity. Built with Code. Exploring the Future of AI.",
  location: "Bhopal, Madhya Pradesh, India",
  locationShort: "Bhopal, India",
  availability: "Open to internships, freelance & collaborations",
  email: "uddinmasih882@gmail.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://masihuddin.dev").replace(/\/$/, ""),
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
