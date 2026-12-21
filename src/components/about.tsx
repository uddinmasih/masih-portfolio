import { CodeIcon, FlaskIcon, NetworkIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { MarginMark } from "@/components/margin-mark";
import { siteConfig } from "@/content/profile";

const quickFacts = [
  { label: "Based in", value: "Bhopal, MP, India" },
  { label: "Education", value: "B.Tech CSE · Third Year" },
  { label: "College", value: "All Saint's College of Technology" },
  { label: "Graduation", value: "Expected 2028" },
  { label: "Focus", value: "AI, LLMs & Full Stack" },
  { label: "Availability", value: "Internships · Freelance · Collaboration" },
];

const currently = [
  {
    icon: CodeIcon,
    title: "Building full stack foundations",
    text: "Turning core programming skills into complete, thoughtful web experiences.",
  },
  {
    icon: NetworkIcon,
    title: "Exploring LLM training & evaluation",
    text: "Learning how structured feedback and quality review shape better models.",
  },
  {
    icon: FlaskIcon,
    title: "Experimenting with AI-assisted workflows",
    text: "Using modern tools to prototype faster, without skipping understanding.",
  },
];

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          index="01"
          kicker="About me"
          id="about-title"
          title={
            <>
              Software, AI, and <span className="text-muted">learning in the open.</span>
            </>
          }
          description="An authentic snapshot of where I am, what I'm learning, and how I approach technology."
        />

        <div className="about__grid">
          <Reveal className="about__story">
            <p className="about__lead">
              I&apos;m at the intersection of <span className="text-accent">software engineering</span> and{" "}
              <span className="text-accent">artificial intelligence</span> — learning by building,
              collaborating, and taking on real-world challenges.
            </p>
            <p>
              I&apos;m a third-year Computer Science Engineering student at All Saint&apos;s College
              of Technology, Bhopal, with a strong interest in Artificial Intelligence, Large
              Language Models, and Full Stack Software Development.
            </p>
            <p>
              My journey started with programming fundamentals and grew into hands-on work with LLM
              training-related projects, AI evaluation workflows, and collaborative technology
              projects. Along the way, I&apos;ve built working knowledge of Java, Python, SQL, and
              C++, alongside an interest in frontend and backend development.
            </p>
            <p>
              What excites me most is the space where software meets intelligence — building
              practical products while understanding how AI systems are trained, evaluated, and
              improved. I&apos;m always refining my problem-solving, exploring modern approaches like
              AI-assisted development and vibe coding, and learning in the open.
            </p>

            <blockquote className="about__quote">
              <MarginMark size={15} className="about__quote-mark" />
              <p>{siteConfig.tagline}</p>
              <footer>The way I try to work, every day</footer>
            </blockquote>
          </Reveal>

          <div className="about__side">
            <Reveal delay={80}>
              <div className="facts-card">
                <div className="facts-card__head">
                  <span className="mono-label">Quick facts</span>
                  <span className="facts-card__id">Ref. 001</span>
                </div>
                <dl className="facts-card__list">
                  {quickFacts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="currently-card">
                <span className="mono-label">Currently</span>
                <ul className="currently-card__list">
                  {currently.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.title}>
                        <span className="currently-card__icon" aria-hidden="true">
                          <Icon size={17} />
                        </span>
                        <div>
                          <strong>{item.title}</strong>
                          <p>{item.text}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
