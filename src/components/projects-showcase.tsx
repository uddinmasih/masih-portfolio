"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectArt } from "@/components/project-art";
import { GithubIcon } from "@/components/icons";
import { projectFilters, projects, type ProjectFilter } from "@/content/projects";
import { socialLinks } from "@/content/profile";

type FilterId = "all" | ProjectFilter;

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<FilterId>("all");

  const visibleProjects = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.filter === filter)),
    [filter],
  );

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          index="04"
          kicker="Selected projects"
          id="projects-title"
          title={
            <>
              Work that turns learning <span className="text-muted">into practice.</span>
            </>
          }
          description="A transparent look at applied AI experience and academic builds. Where public evidence isn't available, projects are presented honestly as case studies — never as shipped products."
        />

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((item) => {
            const count =
              item.id === "all"
                ? projects.length
                : projects.filter((project) => project.filter === item.id).length;
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`filter-button${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setFilter(item.id as FilterId)}
              >
                {item.label}
                <span className="filter-button__count">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}.
        </p>

        <div className="project-grid" key={filter}>
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 70}
              className={project.featured ? "project-grid__featured" : undefined}
            >
              <article className={`project-card project-card--${project.accent}`}>
                <div className="project-card__art">
                  <ProjectArt
                    variant={project.art}
                    decorative
                    className="project-card__art-svg"
                  />
                  <span className="project-card__art-shade" aria-hidden="true" />
                  <span className="project-card__status">{project.status}</span>
                  <span className="project-card__period">{project.period}</span>
                </div>

                <div className="project-card__body">
                  <p className="project-card__category">{project.category}</p>
                  <h3 className="project-card__title">
                    <Link href={`/projects/${project.slug}`} className="project-card__link">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <ul className="tag-list" aria-label="Technologies and skills">
                    {project.tech.slice(0, 4).map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-card__footer">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-link project-card__cta"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      View case study <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                    <div className="project-card__ext">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__ext-link"
                          aria-label={`${project.title} on GitHub (opens in a new tab)`}
                        >
                          <GithubIcon size={15} />
                        </a>
                      ) : null}
                      {project.demoUrl ? (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__ext-link"
                          aria-label={`${project.title} live demo (opens in a new tab)`}
                        >
                          <ExternalLink size={15} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="projects__footnote">
            <FolderGit2 size={18} aria-hidden="true" />
            <p>
              More public builds are on the way. Follow my progress and open-source experiments on{" "}
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
