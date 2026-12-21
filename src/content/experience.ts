export type Experience = {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  points: string[];
  skills: string[];
  note?: string;
  featured?: boolean;
};

export const experiences: Experience[] = [
  {
    id: "applied-ai",
    period: "Ongoing",
    role: "Contributor — LLM Training & Evaluation",
    organization: "Independent & collaborative projects",
    location: "Remote / Project-based",
    type: "Applied AI experience",
    featured: true,
    summary:
      "Hands-on exposure to the workflows behind reliable language models — from structured instructions and data quality to output evaluation.",
    points: [
      "Contributed to LLM training-related workflows involving structured tasks, clear instructions, and quality guidelines.",
      "Evaluated AI-generated responses for instruction following, relevance, coherence, and overall quality against rubrics.",
      "Applied prompt engineering practices to frame tasks clearly and test model behaviour across variations.",
      "Reviewed AI data samples for consistency and edge cases, documenting findings to support improvement.",
      "Collaborated in team-based project environments with an emphasis on communication and consistent standards.",
    ],
    skills: [
      "LLM Training Workflows",
      "AI Model Evaluation",
      "Instruction Following",
      "Prompt Engineering",
      "AI Data Workflows",
      "Quality Review",
    ],
    note: "Experience-based showcase. Client names, proprietary datasets, and confidential project details are not disclosed.",
  },
  {
    id: "video-annotation",
    period: "Jun 2025 – Aug 2025",
    role: "Video Annotation Assistant",
    organization: "Contract Robotics Project",
    location: "Bhopal, India",
    type: "Contract",
    summary:
      "Annotated task-based video footage to build high-quality training data for robotics and action-understanding models.",
    points: [
      "Annotated short task-based videos with frame-level action labels, temporal tracking tags, and outcome markers for AI training.",
      "Reviewed and audited datasets across multiple annotators to enforce consistent guidelines and reduce temporal inaccuracies.",
      "Documented complex edge cases and visual occlusion challenges, presenting clear reports to project supervisors to refine labeling guidelines.",
    ],
    skills: ["Video Annotation", "Temporal Tracking", "AI Training Data", "Quality Assurance", "Documentation"],
  },
  {
    id: "data-annotation",
    period: "Jan 2025 – May 2025",
    role: "Data Annotation Intern",
    organization: "Computer Vision Unit",
    location: "Remote",
    type: "Internship",
    summary:
      "Produced precise object-detection annotations and helped keep computer vision datasets clean and consistent.",
    points: [
      "Performed high-precision object detection annotation, bounding-box tagging, and multi-class image classification across visual datasets.",
      "Assisted with dataset cleaning and validation using Python, Pandas, and OpenCV.",
      "Drafted standardized labeling documentation and shared structured feedback with engineering teams to refine class definitions.",
      "Supported annotation quality checks to catch missing or inconsistent labels early.",
    ],
    skills: ["Computer Vision", "Object Detection", "Python", "OpenCV", "Pandas", "Dataset Validation"],
  },
  {
    id: "data-analyst",
    period: "Aug 2024 – Dec 2024",
    role: "Junior Data Analyst Intern",
    organization: "All Saint's College of Technology",
    location: "Bhopal, India",
    type: "Internship",
    summary:
      "Turned academic and survey datasets into clear insights, dashboards, and reliable reports for faculty.",
    points: [
      "Analyzed structured academic and survey datasets using Python, SQL, and Microsoft Excel.",
      "Built interactive Power BI dashboards to track performance metrics and support reporting.",
      "Performed data cleaning and validation checks to improve reporting accuracy.",
      "Supported faculty with data-driven reporting and analysis of performance trends.",
    ],
    skills: ["Python", "SQL", "Excel", "Power BI", "Data Cleaning", "Reporting"],
  },
];
