"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronRightIcon, CodeIcon, MonitorIcon, NetworkIcon, ServerIcon, WorkflowIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { levelLabels, skillCategories, tools } from "@/content/skills";

const iconMap = {
  code: CodeIcon,
  monitor: MonitorIcon,
  server: ServerIcon,
  brain: NetworkIcon,
  workflow: WorkflowIcon,
} as const;

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCategory = skillCategories[activeIndex];
  const ActiveIcon = iconMap[activeCategory.icon];

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % skillCategories.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + skillCategories.length) % skillCategories.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = skillCategories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="Technical skills"
          id="skills-title"
          title={
            <>
              Skills, <span className="text-muted">labelled honestly.</span>
            </>
          }
          description="Working knowledge, honestly labelled. Skills I use confidently are shown separately from tools I'm familiar with or still learning."
        />

        <Reveal>
          <div className="skills__layout">
            <div className="skill-tabs" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
              {skillCategories.map((category, index) => {
                const Icon = iconMap[category.icon];
                const isActive = index === activeIndex;
                return (
                  <button
                    key={category.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls={`skill-panel-${category.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`skill-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <span className="skill-tab__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="skill-tab__body">
                      <span className="skill-tab__index">{category.index}</span>
                      <strong>{category.title}</strong>
                      <small>{category.skills.length} areas</small>
                    </span>
                    <ChevronRightIcon className="skill-tab__chevron" size={16} />
                  </button>
                );
              })}
            </div>

            <div
              key={activeCategory.id}
              className="skill-panel"
              role="tabpanel"
              id={`skill-panel-${activeCategory.id}`}
              aria-labelledby={`skill-tab-${activeCategory.id}`}
              tabIndex={0}
            >
              <div className="skill-panel__head">
                <span className="skill-panel__icon" aria-hidden="true">
                  <ActiveIcon size={22} />
                </span>
                <div>
                  <span className="mono-label">Category {activeCategory.index}</span>
                  <h3>{activeCategory.title}</h3>
                </div>
                <span className="skill-panel__count">{activeCategory.index} / 05</span>
              </div>
              <p className="skill-panel__blurb">{activeCategory.blurb}</p>

              <ul className="skill-list">
                {activeCategory.skills.map((skill) => (
                  <li key={skill.name} className="skill-row">
                    <div className="skill-row__top">
                      <h4>{skill.name}</h4>
                      <span className={`level-badge level-badge--${skill.level}`}>
                        <i aria-hidden="true" />
                        {levelLabels[skill.level]}
                      </span>
                    </div>
                    <p>{skill.note}</p>
                  </li>
                ))}
              </ul>

              <div className="skill-panel__legend" aria-label="Skill level key">
                <span>
                  <i className="legend-dot legend-dot--working" /> Working knowledge
                </span>
                <span>
                  <i className="legend-dot legend-dot--familiar" /> Familiar — developing
                </span>
                <span>
                  <i className="legend-dot legend-dot--learning" /> Learning
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="tools-strip">
            <span className="mono-label">Also working with</span>
            <ul>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
