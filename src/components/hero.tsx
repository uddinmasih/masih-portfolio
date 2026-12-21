import Link from "next/link";
import { ArrowDown, Download, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import { GithubIcon, HackerRankIcon, LinkedinIcon } from "@/components/icons";
import { siteConfig, socialLinks } from "@/content/profile";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="status-pill">
            <span className="status-pill__dot" aria-hidden="true" />
            {siteConfig.availability}
          </p>

          <p className="hero__eyebrow">Full Stack Developer · AI / LLM Enthusiast</p>

          <h1 id="hero-title" className="hero__title">
            Building intelligent solutions through <span className="text-gradient">code &amp; AI.</span>
          </h1>

          <p className="hero__lead">
            I&apos;m <strong>Masih Uddin</strong>, a Computer Science Engineering student and Full Stack
            Developer passionate about Artificial Intelligence, Large Language Models, and modern
            software development. I enjoy exploring new technologies, contributing to AI projects, and
            building practical digital solutions.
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

          <div className="hero__socials">
            <span className="hero__socials-label">Find me online</span>
            <div className="hero__socials-links">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={socialLinks.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HackerRank profile (opens in a new tab)"
              >
                <HackerRankIcon size={18} />
              </a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Send an email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-label="A stylised code profile card representing Masih Uddin">
          <div className="hero-stage">
            <div className="hero-stage__grid" aria-hidden="true" />
            <div className="hero-stage__glow" aria-hidden="true" />
            <div className="hero-stage__ring hero-stage__ring--one" aria-hidden="true" />
            <div className="hero-stage__ring hero-stage__ring--two" aria-hidden="true" />
            <div className="hero-stage__ring hero-stage__ring--three" aria-hidden="true" />
            <span className="hero-stage__marker hero-stage__marker--tl" aria-hidden="true">
              +
            </span>
            <span className="hero-stage__marker hero-stage__marker--tr" aria-hidden="true">
              +
            </span>
            <span className="hero-stage__marker hero-stage__marker--bl" aria-hidden="true">
              +
            </span>
            <span className="hero-stage__marker hero-stage__marker--br" aria-hidden="true">
              +
            </span>

            <div className="code-card">
              <div className="code-card__bar">
                <span className="code-card__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="code-card__file">masih.config.ts</span>
                <span className="code-card__status">
                  <span className="status-pill__dot" aria-hidden="true" /> open to work
                </span>
              </div>
              <pre className="code-card__body">
                <code>
                  <span className="tok-key">const</span> <span className="tok-var">masih</span> = {"{"}
                  {"\n"}  role: <span className="tok-str">&quot;Full Stack Developer&quot;</span>,{"\n"}  focus: [
                  <span className="tok-str">&quot;AI&quot;</span>, <span className="tok-str">&quot;LLMs&quot;</span>,{" "}
                  <span className="tok-str">&quot;Web&quot;</span>],{"\n"}  stack: [<span className="tok-str">&quot;Java&quot;</span>,{" "}
                  <span className="tok-str">&quot;Python&quot;</span>, <span className="tok-str">&quot;SQL&quot;</span>,{" "}
                  <span className="tok-str">&quot;C++&quot;</span>],{"\n"}  learning: <span className="tok-str">&quot;Always&quot;</span>,
                  {"\n"}  location: <span className="tok-str">&quot;Bhopal, India&quot;</span>,{"\n"}
                  {"}"} <span className="tok-key">as const</span>;
                </code>
              </pre>
              <div className="code-card__foot">
                <span>TypeScript</span>
                <span>UTF-8</span>
                <span>Ln 7, Col 2</span>
              </div>
            </div>

            <div className="float-card float-card--focus">
              <span className="float-card__icon float-card__icon--violet" aria-hidden="true">
                <Sparkles size={16} />
              </span>
              <div>
                <span className="float-card__label">Current focus</span>
                <strong>LLM training &amp; evaluation</strong>
              </div>
            </div>

            <div className="float-card float-card--profile">
              <span className="float-card__avatar" aria-hidden="true">
                MU
                <i />
              </span>
              <div>
                <span className="float-card__label">B.Tech CSE · Third year</span>
                <strong>Masih Uddin</strong>
              </div>
            </div>

            <span className="hero-stage__coords" aria-hidden="true">
              25.3176° N, 77.4126° E
            </span>
          </div>
        </div>
      </div>

      <div className="container hero__footer">
        <a href="#about" className="hero__scroll">
          <span className="hero__scroll-track" aria-hidden="true">
            <i />
          </span>
          Scroll to explore
        </a>
        <span className="hero__footer-item">
          <MapPin size={14} aria-hidden="true" /> Bhopal, Madhya Pradesh
        </span>
        <span className="hero__footer-item">
          <GraduationCap size={15} aria-hidden="true" /> B.Tech CSE · Third Year
        </span>
        <span className="hero__footer-item hero__footer-item--mono">Portfolio / 2026</span>
      </div>
    </section>
  );
}
