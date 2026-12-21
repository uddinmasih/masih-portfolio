export type ProjectFilter = "ai" | "fullstack" | "data";

export type ArtVariant = "llm" | "web" | "vision" | "frames" | "chart";

export type Project = {
  slug: string;
  title: string;
  category: string;
  filter: ProjectFilter;
  period: string;
  status: string;
  featured: boolean;
  accent: "violet" | "cyan" | "emerald" | "sky" | "amber";
  art: ArtVariant;
  summary: string;
  role: string;
  overview: string[];
  contributions: string[];
  highlights: { title: string; description: string }[];
  tech: string[];
  githubUrl?: string | null;
  demoUrl?: string | null;
  evidenceNote: string;
  seoDescription: string;
};

export const projectFilters: { id: "all" | ProjectFilter; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "ai", label: "AI & LLM" },
  { id: "fullstack", label: "Full Stack" },
  { id: "data", label: "Data & Vision" },
];

export const projects: Project[] = [
  {
    slug: "llm-training-evaluation",
    title: "LLM Training & Evaluation Workflows",
    category: "Applied AI · LLM Workflows",
    filter: "ai",
    period: "Ongoing",
    status: "Applied experience",
    featured: true,
    accent: "violet",
    art: "llm",
    summary:
      "Hands-on work supporting language-model training and evaluation — turning clear instructions, structured review, and quality criteria into reliable model feedback.",
    role: "Contributor — Training & Evaluation Workflows",
    overview: [
      "This is an applied AI experience rather than a public software product. It covers my hands-on involvement with workflows that support Large Language Model training and evaluation — the human-in-the-loop work that helps models follow instructions, stay relevant, and produce dependable outputs.",
      "The work sits at the intersection of prompt design, structured data review, and rubric-based assessment. I work through task guidelines carefully, judge model responses against explicit criteria, and document the edge cases that make evaluation inconsistent.",
    ],
    contributions: [
      "Contributed to LLM training-related tasks with clear instructions, expected behaviour, and defined quality bars.",
      "Evaluated AI-generated outputs for instruction adherence, relevance, coherence, and format compliance.",
      "Applied prompt engineering to frame tasks clearly and compare model behaviour across prompt variations.",
      "Reviewed structured samples for accuracy and consistency, flagging ambiguous or low-quality cases.",
      "Shared organised feedback and observations with collaborators to improve task guidelines and evaluation consistency.",
    ],
    highlights: [
      {
        title: "Instruction-following review",
        description:
          "Checked whether responses respected every constraint — format, length, tone, and required content — before judging overall quality.",
      },
      {
        title: "Rubric-based evaluation",
        description:
          "Assessed outputs against explicit quality criteria rather than personal preference, keeping judgements consistent and explainable.",
      },
      {
        title: "Quality-focused documentation",
        description:
          "Recorded edge cases and recurring failure patterns so guidelines and future reviews can improve.",
      },
    ],
    tech: [
      "LLM Training Workflows",
      "AI Model Evaluation",
      "Instruction Following",
      "Prompt Engineering",
      "Quality Review",
    ],
    evidenceNote:
      "Applied experience case study. Client names, datasets, and proprietary task details are confidential; no public repository or live demo is attached.",
    seoDescription:
      "How Masih Uddin contributes to LLM training and evaluation workflows through prompt engineering, instruction-following review, and rubric-based output quality assessment.",
  },
  {
    slug: "portfolio-platform",
    title: "Portfolio Platform",
    category: "Full Stack · Web Engineering",
    filter: "fullstack",
    period: "2026",
    status: "In development",
    featured: true,
    accent: "cyan",
    art: "web",
    summary:
      "A personal portfolio designed and built end to end — structured content, dedicated case-study pages, technical SEO, and a secure contact flow.",
    role: "Designer & Full Stack Developer",
    overview: [
      "I built this portfolio to be more than a static resume page: a fast, accessible, and maintainable platform that presents my work honestly and can grow with me.",
      "The site is built with Next.js, React, and TypeScript, backed by a content-first data layer and handcrafted responsive CSS. Every section is driven by structured data, so projects, skills, and experience can be updated without touching layout code.",
    ],
    contributions: [
      "Designed the visual system — a warm paper-and-ink theme, editorial typography, spacing, and reusable component patterns.",
      "Built a responsive, mobile-first interface with accessible navigation, keyboard support, and reduced-motion handling.",
      "Created a typed content layer for profile, skills, experience, achievements, and detailed project case studies.",
      "Implemented technical SEO: metadata, generated Open Graph image, sitemap, robots.txt, web manifest, and JSON-LD structured data.",
      "Developed a server-side contact endpoint with validation, honeypot and timing spam traps, rate limiting, and email delivery.",
    ],
    highlights: [
      {
        title: "Content-first architecture",
        description:
          "Every section reads from typed data files, so updating projects or skills never requires rewriting markup.",
      },
      {
        title: "Performance & discoverability",
        description:
          "Server-rendered pages, optimised fonts, minimal client JavaScript, rich metadata, and a sitemap for search and social sharing.",
      },
      {
        title: "Secure contact flow",
        description:
          "Server-side validation, spam protection, and rate limiting keep the contact form useful without exposing credentials in the browser.",
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "CSS", "REST API", "Resend"],
    evidenceNote:
      "Source code lives in the project repository; a public repository and live demo link will be added once the production domain is connected.",
    seoDescription:
      "Case study of the Masih Uddin portfolio platform — Next.js, React, TypeScript, technical SEO, accessible UI, and a secure contact endpoint.",
  },
  {
    slug: "ai-data-quality",
    title: "AI Dataset Quality & Annotation Workflows",
    category: "Computer Vision · Data Quality",
    filter: "data",
    period: "2024 – 2025",
    status: "Applied experience",
    featured: false,
    accent: "emerald",
    art: "vision",
    summary:
      "Quality assurance for image and video datasets — precise labels, consistent guidelines, and careful handling of edge cases.",
    role: "Data Annotation & Quality Contributor",
    overview: [
      "Across computer vision and robotics projects, I prepared, annotated, and reviewed training data for object detection, classification, and action recognition workflows.",
      "Good models start with trustworthy data. My focus was consistency: applying guidelines the same way across thousands of samples, catching ambiguous frames, and documenting patterns so the next reviewer could make the same call.",
    ],
    contributions: [
      "Annotated images and video frames with bounding boxes, class labels, temporal action tags, and task outcome markers.",
      "Reviewed datasets for missing labels, incorrect classes, duplicate annotations, and guideline drift.",
      "Investigated difficult samples involving occlusion, motion blur, low light, overlapping objects, and incomplete visibility.",
      "Assisted dataset cleaning and validation with Python, Pandas, and OpenCV.",
      "Documented edge cases and recurring issues to refine labeling instructions and quality checks.",
    ],
    highlights: [
      {
        title: "Annotation quality assurance",
        description:
          "Multi-pass reviews caught inconsistent labels and ambiguous samples before they reached model training.",
      },
      {
        title: "Video temporal annotation",
        description:
          "Frame-level action labeling and temporal tracking kept action boundaries accurate across sequences.",
      },
      {
        title: "Guideline documentation",
        description:
          "Clear notes on edge cases and definitions helped teams annotate more consistently.",
      },
    ],
    tech: ["Python", "OpenCV", "Pandas", "Annotation QA", "Guideline Compliance", "Edge-Case Analysis"],
    evidenceNote:
      "Applied experience case study. Client names, dataset details, and proprietary metrics are confidential; no public dataset, repository, or demo is attached.",
    seoDescription:
      "Applied AI data quality work by Masih Uddin — image and video annotation, quality assurance, edge-case analysis, and dataset validation.",
  },
  {
    slug: "gesture-recognition-dataset",
    title: "Video Dataset Preparation for Gesture Recognition",
    category: "Computer Vision · Academic Project",
    filter: "data",
    period: "Academic project",
    status: "Academic",
    featured: false,
    accent: "sky",
    art: "frames",
    summary:
      "Prepared and validated frame-level video data for hand-gesture recognition research — from organising clips to checking annotation quality.",
    role: "Student Researcher & Dataset Contributor",
    overview: [
      "An academic project focused on preparing video datasets for hand-gesture recognition experiments. The work covered organising raw clips, extracting usable frames, annotating gestures, and validating samples for consistency.",
      "It gave me a practical understanding of how computer vision datasets are structured and how early data decisions affect model training and evaluation.",
    ],
    contributions: [
      "Organised and prepared hand-gesture video clips into a structured dataset for experimentation.",
      "Annotated and validated frame-level samples to keep labels consistent across clips.",
      "Collaborated with peers to cross-check annotations and resolve unclear samples.",
      "Performed exploratory data checks to understand class balance and sample quality.",
    ],
    highlights: [
      {
        title: "Frame-level annotations",
        description:
          "Labelled gesture clips at the frame level so sequences could be used for recognition experiments.",
      },
      {
        title: "Consistency checks",
        description:
          "Cross-checked annotations with peers to reduce label noise and resolve ambiguous clips.",
      },
      {
        title: "Structured dataset preparation",
        description:
          "Organised raw video into a clean, validated dataset ready for analysis and model input.",
      },
    ],
    tech: ["Python", "OpenCV", "NumPy", "Frame Annotation", "Dataset Validation"],
    evidenceNote:
      "Academic project. No public repository or live demo is available; this summary reflects the work completed as part of coursework.",
    seoDescription:
      "Academic computer vision project by Masih Uddin — preparing and validating a frame-level video dataset for hand-gesture recognition.",
  },
  {
    slug: "app-store-predictive-analytics",
    title: "Predictive Analytics for App Store Data",
    category: "Data & ML · Academic Project",
    filter: "data",
    period: "Academic project",
    status: "Academic",
    featured: false,
    accent: "amber",
    art: "chart",
    summary:
      "Explored what drives app downloads using regression, exploratory analysis, and clear dashboards that communicate the findings.",
    role: "Student Analyst",
    overview: [
      "An academic analytics project studying the factors that influence application downloads in app store data. I cleaned and explored the dataset, built regression models, and translated the results into visuals that non-technical readers could follow.",
      "The project strengthened the same workflow I use in AI data work: inspect the data, question it, clean it carefully, and communicate only what the evidence supports.",
    ],
    contributions: [
      "Cleaned, prepared, and explored app store datasets to identify meaningful factors affecting downloads.",
      "Built and compared regression models to study relationships between app attributes and download outcomes.",
      "Designed dashboard visuals to communicate analytical findings clearly.",
      "Documented assumptions and limitations so conclusions were not overstated.",
    ],
    highlights: [
      {
        title: "Data preparation",
        description:
          "Handled missing values, inconsistent formats, and outliers before any modelling began.",
      },
      {
        title: "Regression modelling",
        description:
          "Used regression analysis to examine which app attributes were associated with download outcomes.",
      },
      {
        title: "Analytics communication",
        description:
          "Presented findings through dashboards and summaries designed for non-technical readers.",
      },
    ],
    tech: ["Python", "Pandas", "Regression", "Power BI", "Data Visualisation"],
    evidenceNote:
      "Academic project. No public repository or live dashboard is available; this summary reflects coursework and reported findings.",
    seoDescription:
      "Academic data analytics project by Masih Uddin — regression modelling and dashboard analysis of factors influencing app store downloads.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
