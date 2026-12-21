export type SkillLevel = "working" | "familiar" | "learning";

export type Skill = {
  name: string;
  level: SkillLevel;
  note: string;
};

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  blurb: string;
  icon: "code" | "monitor" | "server" | "brain" | "workflow";
  skills: Skill[];
};

export const levelLabels: Record<SkillLevel, string> = {
  working: "Working knowledge",
  familiar: "Familiar",
  learning: "Learning",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming Languages",
    shortTitle: "Languages",
    blurb:
      "Core languages I use to reason through problems, structure logic, and build working software.",
    icon: "code",
    skills: [
      {
        name: "Java",
        level: "working",
        note: "Object-oriented programming, classes, collections, and core language fundamentals.",
      },
      {
        name: "Python",
        level: "working",
        note: "Scripting, data workflows, automation, and working with libraries such as Pandas and OpenCV.",
      },
      {
        name: "SQL",
        level: "working",
        note: "Querying, filtering, joins, and structured database fundamentals.",
      },
      {
        name: "C++",
        level: "working",
        note: "Programming fundamentals, logic building, and problem-solving practice.",
      },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    shortTitle: "Frontend",
    blurb:
      "Building clean, responsive interfaces that feel fast and intuitive on every screen.",
    icon: "monitor",
    skills: [
      {
        name: "HTML",
        level: "working",
        note: "Semantic structure and accessible document markup.",
      },
      {
        name: "CSS",
        level: "working",
        note: "Modern layouts, visual styling, transitions, and responsive design.",
      },
      {
        name: "JavaScript",
        level: "working",
        note: "DOM interactions, events, asynchronous requests, and browser APIs.",
      },
      {
        name: "Responsive Web Design",
        level: "working",
        note: "Mobile-first layouts that adapt cleanly across phones, tablets, and desktops.",
      },
      {
        name: "React.js",
        level: "familiar",
        note: "Component-based UI fundamentals — actively strengthening through hands-on builds.",
      },
    ],
  },
  {
    id: "backend",
    index: "03",
    title: "Backend Development",
    shortTitle: "Backend",
    blurb:
      "Connecting interfaces to logic, APIs, and data with a solid understanding of the fundamentals.",
    icon: "server",
    skills: [
      {
        name: "Python-based backend development",
        level: "working",
        note: "Scripts, data processing, and server-side logic fundamentals.",
      },
      {
        name: "Java-based development",
        level: "working",
        note: "Object-oriented application structure and core backend concepts.",
      },
      {
        name: "Database integration",
        level: "working",
        note: "Connecting applications to structured data and keeping queries clean.",
      },
      {
        name: "SQL",
        level: "working",
        note: "Relational data modelling basics, queries, and data validation.",
      },
      {
        name: "REST API fundamentals",
        level: "familiar",
        note: "Understanding resources, HTTP methods, JSON payloads, and endpoint design.",
      },
    ],
  },
  {
    id: "ai",
    index: "04",
    title: "Artificial Intelligence & LLMs",
    shortTitle: "AI & LLMs",
    blurb:
      "Practical exposure to how language models are trained, evaluated, and improved — with a focus on quality.",
    icon: "brain",
    skills: [
      {
        name: "Large Language Models (LLMs)",
        level: "working",
        note: "Understanding model behaviour, capabilities, and limitations in real workflows.",
      },
      {
        name: "LLM Training Workflows",
        level: "working",
        note: "Task design, data preparation, quality checks, and feedback loops.",
      },
      {
        name: "AI Model Evaluation",
        level: "working",
        note: "Assessing outputs against rubrics for accuracy, relevance, and quality.",
      },
      {
        name: "Prompt Engineering",
        level: "working",
        note: "Writing clear, structured instructions that guide reliable responses.",
      },
      {
        name: "Instruction Following Evaluation",
        level: "working",
        note: "Checking whether responses respect constraints, format, and intent.",
      },
      {
        name: "AI Data Workflows",
        level: "working",
        note: "Annotation, quality review, edge-case documentation, and dataset hygiene.",
      },
    ],
  },
  {
    id: "practices",
    index: "05",
    title: "Development Practices",
    shortTitle: "Practices",
    blurb:
      "The habits and ways of working that turn individual skills into dependable results.",
    icon: "workflow",
    skills: [
      {
        name: "Full Stack Development",
        level: "working",
        note: "Comfortable moving between interface, application logic, and data layers.",
      },
      {
        name: "Problem Solving",
        level: "working",
        note: "Breaking ambiguous problems into testable, manageable steps.",
      },
      {
        name: "AI-Assisted Development",
        level: "working",
        note: "Using AI tools thoughtfully to explore ideas, prototype, and improve code.",
      },
      {
        name: "Vibe Coding",
        level: "working",
        note: "Fast, intent-driven prototyping with AI while reviewing and refining the result.",
      },
      {
        name: "Team Collaboration",
        level: "working",
        note: "Clear communication, shared standards, and reliable follow-through.",
      },
      {
        name: "Debugging & Testing",
        level: "working",
        note: "Tracing issues methodically, validating assumptions, and checking edge cases.",
      },
    ],
  },
];

export const tools = [
  "Git",
  "GitHub",
  "VS Code",
  "Postman",
  "Linux",
  "OpenCV",
  "Pandas",
  "NumPy",
  "Power BI",
  "Tableau",
  "Excel",
];
