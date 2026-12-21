import { ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          index="03"
          kicker="Experience & AI work"
          id="experience-title"
          title={
            <>
              Learning through <span className="text-muted">real work.</span>
            </>
          }
          description="Hands-on exposure to AI workflows, data quality, and analytics — each role added a practical layer to how I work with technology."
        />

        <ol className="timeline">
          {experiences.map((exp, index) => (
            <li key={exp.id} className="timeline__item">
              <span className="timeline__marker" aria-hidden="true">
                <i />
              </span>
              <Reveal delay={index * 60}>
                <article className={`exp-card${exp.featured ? " exp-card--featured" : ""}`}>
                  <div className="exp-card__meta">
                    <span className="exp-card__index">0{index + 1}</span>
                    <span className="exp-card__period">{exp.period}</span>
                    <span className="exp-card__type">{exp.type}</span>
                    {exp.featured ? (
                      <span className="exp-card__focus">
                        <Sparkles size={13} aria-hidden="true" /> AI focus
                      </span>
                    ) : null}
                  </div>

                  <div className="exp-card__body">
                    <header className="exp-card__header">
                      <h3>{exp.role}</h3>
                      <p className="exp-card__org">
                        {exp.organization} <span aria-hidden="true">·</span> {exp.location}
                      </p>
                    </header>

                    <p className="exp-card__summary">{exp.summary}</p>

                    <ul className="exp-card__points">
                      {exp.points.map((point) => (
                        <li key={point}>
                          <span className="exp-card__bullet" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="tag-list" aria-label={`Skills used in ${exp.role}`}>
                      {exp.skills.map((skill) => (
                        <li key={skill} className="tag">
                          {skill}
                        </li>
                      ))}
                    </ul>

                    {exp.note ? (
                      <p className="exp-card__note">
                        <ShieldCheck size={15} aria-hidden="true" />
                        {exp.note}
                      </p>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={80}>
          <div className="confidential-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <p>
              <strong>A note on confidentiality.</strong> Some AI projects are covered by client or
              project confidentiality. Only my role, scope of contribution, and skills are shared —
              never private data, client names, or proprietary details.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
