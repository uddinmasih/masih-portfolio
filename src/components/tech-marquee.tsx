const toolkitItems = [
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
    <aside className="toolkit" aria-label="Technologies and focus areas">
      <div className="container toolkit__inner">
        <span className="toolkit__label">Working toolkit</span>
        <ul className="toolkit__list">
          {toolkitItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
