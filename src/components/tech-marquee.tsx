const marqueeItems = [
  "Java",
  "Python",
  "SQL",
  "C++",
  "JavaScript",
  "HTML",
  "CSS",
  "React.js",
  "LLM Training Workflows",
  "AI Model Evaluation",
  "Prompt Engineering",
  "Full Stack Development",
];

export function TechMarquee() {
  return (
    <div className="marquee" aria-label="Technologies and focus areas">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul className="marquee__group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
            {marqueeItems.map((item) => (
              <li key={`${copy}-${item}`} className="marquee__item">
                <span className="marquee__diamond" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
