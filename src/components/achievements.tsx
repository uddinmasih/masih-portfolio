import {
  ArrowUpRightIcon,
  AwardIcon,
  BookOpenIcon,
  CalendarIcon,
  GithubIcon,
  GraduationIcon,
  HackerRankIcon,
  MapPinIcon,
  SealCheckIcon,
  TrophyIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { certifications, education, githubProfile, hackerRank } from "@/content/achievements";
import { socialLinks } from "@/content/profile";

export function Achievements() {
  return (
    <section id="achievements" className="section achievements" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeading
          index="05"
          kicker="Achievements & education"
          id="achievements-title"
          title={
            <>
              Credentials grounded <span className="text-muted">in practice.</span>
            </>
          }
          description="Education, certifications, and coding practice — shared with verified details only. No unverified ranks or inflated statistics."
        />

        <div className="achievements__grid">
          <div className="achievements__main">
            <Reveal>
              <article className="hackerrank-card">
                <div className="hackerrank-card__head">
                  <span className="icon-tile icon-tile--emerald" aria-hidden="true">
                    <TrophyIcon size={22} />
                  </span>
                  <div>
                    <span className="mono-label">Coding profile</span>
                    <h3>{hackerRank.platform}</h3>
                  </div>
                  <span className="hackerrank-card__logo" aria-hidden="true">
                    <HackerRankIcon size={28} />
                  </span>
                </div>

                <p className="hackerrank-card__summary">{hackerRank.summary}</p>

                <div className="hackerrank-card__focus">
                  <span className="mono-label">Practice areas</span>
                  <ul className="tag-list">
                    {hackerRank.focusAreas.map((area) => (
                      <li key={area} className="tag">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                {hackerRank.verifiedAchievements.length > 0 ? (
                  <ul className="hackerrank-card__achievements">
                    {hackerRank.verifiedAchievements.map((item) => (
                      <li key={item.label}>
                        <SealCheckIcon size={16} />
                        <span>
                          <strong>{item.label}</strong> {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="hackerrank-card__note">
                    <SealCheckIcon size={15} />
                    {hackerRank.note}
                  </p>
                )}

                <a
                  href={socialLinks.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--small"
                >
                  Visit HackerRank
                  <ArrowUpRightIcon size={15} />
                </a>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="education-card">
                <div className="education-card__head">
                  <span className="icon-tile icon-tile--violet" aria-hidden="true">
                    <GraduationIcon size={22} />
                  </span>
                  <div>
                    <span className="mono-label">Education</span>
                    <h3>{education.degree}</h3>
                  </div>
                  <span className="education-card__status">{education.status}</span>
                </div>

                <p className="education-card__degree">
                  {education.specialization} <span aria-hidden="true">·</span>{" "}
                  <span className="text-accent">{education.institution}</span>
                </p>

                <div className="education-card__meta">
                  <span>
                    <MapPinIcon size={15} /> {education.location}
                  </span>
                  <span>
                    <CalendarIcon size={15} /> Expected graduation {education.expectedGraduation}
                  </span>
                </div>

                <div className="education-card__progress" aria-label="Academic progress: third year of a four-year degree">
                  <div className="education-card__progress-head">
                    <span className="mono-label">Academic journey</span>
                    <span className="mono-label">Year 3 / 4</span>
                  </div>
                  <div className="education-card__bars" aria-hidden="true">
                    <i className="is-filled" />
                    <i className="is-filled" />
                    <i className="is-filled is-current" />
                    <i />
                  </div>
                </div>

                <div className="education-card__coursework">
                  <span className="mono-label">
                    <BookOpenIcon size={13} /> Core areas of study
                  </span>
                  <ul className="tag-list">
                    {education.focusAreas.map((area) => (
                      <li key={area} className="tag">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="achievements__side">
            <Reveal delay={70}>
              <article className="side-card">
                <div className="side-card__head">
                  <span className="icon-tile icon-tile--amber" aria-hidden="true">
                    <AwardIcon size={20} />
                  </span>
                  <div>
                    <span className="mono-label">Learning</span>
                    <h3>Certifications</h3>
                  </div>
                </div>
                <ul className="cert-list">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <span className="cert-list__year">{cert.year}</span>
                      <div>
                        <strong>{cert.title}</strong>
                        <span>{cert.issuer}</span>
                      </div>
                      <SealCheckIcon size={17} className="cert-list__icon" />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={130}>
              <article className="side-card github-card">
                <div className="side-card__head">
                  <span className="icon-tile icon-tile--sky" aria-hidden="true">
                    <GithubIcon size={20} />
                  </span>
                  <div>
                    <span className="mono-label">Open source &amp; code</span>
                    <h3>GitHub</h3>
                  </div>
                </div>
                <p>{githubProfile.summary}</p>
                <div className="github-card__handle">
                  <span aria-hidden="true">@</span>
                  {githubProfile.username}
                </div>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--ghost btn--small"
                >
                  Visit GitHub
                  <ArrowUpRightIcon size={15} />
                </a>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
