import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";
import { GithubIcon, HackerRankIcon, LinkedinIcon } from "@/components/icons";
import { MarginMark } from "@/components/margin-mark";
import { siteConfig, socialLinks } from "@/content/profile";

const sheetRows = [
  {
    label: "Education",
    title: "B.Tech, Computer Science Engineering",
    detail: "Third year · All Saint's College of Technology · expected 2028",
  },
  {
    label: "Core stack",
    title: "Java, Python, SQL, C++",
    detail: "Working knowledge across coursework, data work, and projects",
  },
  {
    label: "Applied AI",
    title: "LLM training & evaluation",
    detail: "Instruction-following review, rubrics, and feedback loops",
  },
  {
    label: "Front end",
    title: "React.js, JavaScript, HTML, CSS",
    detail: "Responsive interfaces, built and still being strengthened",
  },
];

const marginNotes = [
  "Rubric-based output evaluation",
  "Annotation quality checks",
  "Guideline documentation",
];

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Full Stack Developer · AI / LLM enthusiast</p>

          <h1 id="hero-title" className="hero__title">
            I build full-stack software and evaluate AI models.
          </h1>

          <p className="hero__lead">
            I&apos;m <strong>Masih Uddin</strong>, a third-year Computer Science Engineering student in
            Bhopal, India. I work on LLM training and evaluation workflows, data quality, and full
            stack development — and I&apos;m looking for internships, freelance work, and
            collaborations.
          </p>

          <div className="hero__actions">
            <Link href="#projects" className="btn btn--primary btn--lg">
              Explore my work
              <ArrowDown size={17} aria-hidden="true" />
            </Link>
            <a href={siteConfig.resumePath} download className="btn btn--ghost btn--lg">
              <Download size={17} aria-hidden="true" />
              Download resume
            </a>
          </div>

          <div className="hero__socials" aria-label="Profiles and contact">
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={16} />
              GitHub
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
            <a href={socialLinks.hackerrank} target="_blank" rel="noopener noreferrer">
              <HackerRankIcon size={16} />
              HackerRank
            </a>
            <a href={`mailto:${siteConfig.email}`}>
              <span className="hero__socials-dot" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <figure className="review" aria-label="Profile review sheet for Masih Uddin">
          <div className="review__underlay" aria-hidden="true" />
          <div className="review__sheet">
            <header className="review__head">
              <span>Profile review</span>
              <span>Sheet 01 / 2026</span>
            </header>

            <div className="review__identity">
              <h2>Masih Uddin</h2>
              <p>Full Stack Developer · AI / LLM enthusiast</p>
            </div>

            <dl className="review__rows">
              {sheetRows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>
                    <strong>{row.title}</strong>
                    <span>{row.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="review__margin">
              <span className="review__margin-label">In the margin</span>
              <ul>
                {marginNotes.map((note) => (
                  <li key={note}>
                    <MarginMark size={13} />
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <footer className="review__foot">
              <span>Bhopal, Madhya Pradesh</span>
              <span>Open to internships, freelance &amp; collaborations</span>
            </footer>
          </div>
        </figure>
      </div>

      <div className="container hero__footer">
        <span className="hero__footer-status">
          <span className="status-dot" aria-hidden="true" />
          {siteConfig.availability}
        </span>
        <span className="hero__footer-item">B.Tech CSE · Third year</span>
        <span className="hero__footer-item">Portfolio / 2026</span>
      </div>
    </section>
  );
}
