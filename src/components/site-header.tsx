"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Mail, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { navItems, siteConfig, socialLinks } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <div className="container site-header__inner">
        <Link href="/#home" className="brand" aria-label="Masih Uddin — back to top" onClick={() => setMenuOpen(false)}>
          <span className="brand__mark" aria-hidden="true">
            MU
          </span>
          <span className="brand__text">
            <strong>Masih Uddin</strong>
            <small>Full Stack · AI</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = pathname === "/" && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`site-nav__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <a
            className="icon-button"
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <GithubIcon size={17} />
          </a>
          <a
            className="icon-button"
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <LinkedinIcon size={17} />
          </a>
          <a className="btn btn--primary btn--small header__resume" href={siteConfig.resumePath} download>
            <Download size={15} aria-hidden="true" />
            Resume
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu">
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navItems.map((item, index) => (
              <Link
                key={item.id}
                href={item.href}
                className={`mobile-menu__link${
                  pathname === "/" && activeSection === item.id ? " is-active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-menu__index">0{index + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <a className="btn btn--primary" href={siteConfig.resumePath} download onClick={() => setMenuOpen(false)}>
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <div className="mobile-menu__socials">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                <GithubIcon size={16} /> GitHub
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={16} /> LinkedIn
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
