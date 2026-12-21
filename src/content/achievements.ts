export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Computer Science Engineering",
  institution: "All Saint's College of Technology",
  location: "Bhopal, Madhya Pradesh, India",
  status: "Third-Year Undergraduate Student",
  expectedGraduation: "2028",
  focusAreas: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Object-Oriented Programming",
    "Web Technologies",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const certifications = [
  {
    title: "Machine Learning Foundations",
    issuer: "Coursera",
    year: "2024",
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL",
    year: "2024",
  },
  {
    title: "SQL for Data Analysis",
    issuer: "Udemy",
    year: "2023",
  },
];

export const hackerRank = {
  platform: "HackerRank",
  label: "Coding practice & problem solving",
  summary:
    "I use HackerRank to strengthen my problem-solving and SQL fundamentals through coding challenges. Practice spans core programming, query logic, and data-structure based exercises — with a focus on clean, reliable solutions.",
  focusAreas: ["Problem Solving", "SQL", "Python", "Java", "C++"],
  /**
   * Only verified achievements belong here. No rank, badge count, or
   * certification is shown until it has been confirmed on the live profile.
   */
  verifiedAchievements: [] as { label: string; detail: string }[],
  note: "Verified badges, skill certifications, and rank are published on the HackerRank profile as they are confirmed.",
};

export const githubProfile = {
  username: "uddinmasih",
  summary:
    "Code experiments, learning projects, and public work live on GitHub as they are ready to share.",
};
