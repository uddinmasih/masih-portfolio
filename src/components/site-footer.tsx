import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { GithubIcon, HackerRankIcon, LinkedinIcon } from "@/components/icons";
import { navItems, siteConfig, socialLinks } from "@/content/profile";

const footerNav = navItems.filter((item) => item.id !== "home");

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/#home" className="brand" aria-label="Masih Uddin — back to top">
              <span className="brand__mark" aria-hidden="true">
                MU
              </span>
              <span className="brand__text">
                <strong>Masih Uddin</strong>
                <small>Full Stack · AI</small>
              </span>
            </Link>
            <p className="site-footer__tagline">{siteConfig.tagline}</p>
            <p className="site-footer__meta">
              <MapPin size={14} aria-hidden="true" /> {siteConfig.location}
            </p>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__col">
              <h3>Navigate</h3>
              <ul>
                {footerNav.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h3>Connect</h3>
              <ul>
                <li>
                  <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                    <GithubIcon size={15} /> GitHub
                  </a>
                </li>
                <li>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedinIcon size={15} /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={socialLinks.hackerrank} target="_blank" rel="noopener noreferrer">
                    <HackerRankIcon size={15} /> HackerRank
                  </a>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h3>Get in touch</h3>
              <ul>
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="site-footer__email">
                    <Mail size={15} /> {siteConfig.email}
                  </a>
                </li>
                <li>
                  <Link href="/#contact">Start a conversation →</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} Masih Uddin. All rights reserved.</p>
          <p className="site-footer__built">
            Designed &amp; built with <span aria-hidden="true">◆</span> Next.js, React &amp; TypeScript
          </p>
          <Link href="/#home" className="site-footer__top-link">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
