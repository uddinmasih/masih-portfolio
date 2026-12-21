import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { ProjectArt } from "@/components/project-art";
import { getNextProject, getProject, projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study`,
    description: project.seoDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Case Study | Masih Uddin`,
      description: project.seoDescription,
      url: `/projects/${project.slug}`,
      siteName: "Masih Uddin — Portfolio",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Masih Uddin`,
      description: project.seoDescription,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const hasPublicLinks = Boolean(project.githubUrl || project.demoUrl);

  return (
    <main id="main" className="project-page">
      <article>
        <header className="project-hero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumb">
              <Link href="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link href="/#projects">Projects</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">{project.title}</span>
            </nav>

            <div className="project-hero__grid">
              <div className="project-hero__copy">
                <div className="project-hero__badges">
                  <span className={`chip chip--${project.accent}`}>{project.category}</span>
                  <span className="chip chip--outline">
                    <i className="chip__dot" aria-hidden="true" /> {project.status}
                  </span>
                </div>
                <h1>{project.title}</h1>
                <p className="project-hero__lead">{project.summary}</p>

                <div className="project-hero__actions">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <GithubIcon size={17} /> View on GitHub
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <ExternalLink size={16} /> Live demo
                    </a>
                  ) : null}
                  <Link href="/#contact" className={`btn ${hasPublicLinks ? "btn--ghost" : "btn--primary"}`}>
                    Discuss a similar project
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <dl className="project-hero__meta">
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{project.period}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                <div>
                  <dt>Evidence</dt>
                  <dd>{hasPublicLinks ? "Public links available" : "Case study only"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        <div className="container">
          <div className={`project-banner project-banner--${project.accent}`}>
            <ProjectArt
              variant={project.art}
              label={`Illustration representing ${project.title}`}
              className="project-banner__art"
            />
          </div>
        </div>

        <div className="container project-body">
          <aside className="project-aside">
            <div className="project-aside__sticky">
              <span className="mono-label">At a glance</span>
              <dl className="project-aside__list">
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Timeline</dt>
                  <dd>{project.period}</dd>
                </div>
                <div>
                  <dt>Type</dt>
                  <dd>{project.status}</dd>
                </div>
              </dl>

              <div className="project-aside__tech">
                <span className="mono-label">Skills &amp; tech</span>
                <ul className="tag-list">
                  {project.tech.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/#projects" className="text-link project-aside__back">
                <ArrowLeft size={15} aria-hidden="true" /> All projects
              </Link>
            </div>
          </aside>

          <div className="project-content">
            <section className="project-section" aria-labelledby="project-overview">
              <span className="mono-label">01 — Overview</span>
              <h2 id="project-overview">The context</h2>
              {project.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </section>

            <section className="project-section" aria-labelledby="project-contribution">
              <span className="mono-label">02 — Contribution</span>
              <h2 id="project-contribution">What I worked on</h2>
              <ul className="project-contributions">
                {project.contributions.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="project-section" aria-labelledby="project-highlights">
              <span className="mono-label">03 — Highlights</span>
              <h2 id="project-highlights">Key focus areas</h2>
              <div className="project-highlights">
                {project.highlights.map((highlight, index) => (
                  <div key={highlight.title} className="project-highlight">
                    <span className="project-highlight__index">0{index + 1}</span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="project-section" aria-labelledby="project-evidence">
              <span className="mono-label">04 — Evidence &amp; notes</span>
              <h2 id="project-evidence">A transparent note</h2>
              <div className="project-evidence">
                <ShieldCheck size={20} aria-hidden="true" />
                <p>{project.evidenceNote}</p>
              </div>
            </section>
          </div>
        </div>

        <section className="container project-next" aria-label="Next project">
          <Link href={`/projects/${nextProject.slug}`} className={`next-project next-project--${nextProject.accent}`}>
            <div className="next-project__copy">
              <span className="mono-label">Next case study</span>
              <h2>{nextProject.title}</h2>
              <p>{nextProject.summary}</p>
              <span className="text-link">
                View case study <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
            <div className="next-project__art" aria-hidden="true">
              <ProjectArt variant={nextProject.art} decorative />
            </div>
          </Link>
        </section>

        <section className="container project-cta">
          <div className="project-cta__card">
            <div>
              <span className="mono-label">Let&apos;s connect</span>
              <h2>Have a similar idea or role in mind?</h2>
              <p>
                I&apos;m open to internships, freelance work, and collaborations where I can
                contribute and keep learning.
              </p>
            </div>
            <Link href="/#contact" className="btn btn--primary btn--lg">
              Start a conversation
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
