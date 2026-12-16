/**
 * Only technologies evidenced by the original portfolio, certificates or
 * public GitHub repositories. Icons are resolved in components/ui/TechIcon.tsx.
 */
export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive, accessible interfaces and client-side state.",
    skills: ["HTML", "CSS", "JavaScript", "React", "React Router", "Redux Toolkit", "Tailwind CSS", "SCSS"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "APIs, authentication and real-time communication.",
    skills: ["Node.js", "Express", "REST APIs", "JWT", "Socket.io"],
  },
  {
    id: "database",
    title: "Database",
    description: "Document and relational data modelling and persistence.",
    skills: ["MongoDB", "MySQL"],
  },
  {
    id: "languages",
    title: "Languages",
    description: "General-purpose programming beyond the web.",
    skills: ["JavaScript", "Java", "Python", "PHP"],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Version control, design hand-off and deployment.",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Render"],
  },
];
