export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://harshpanchal-portfolio.vercel.app"
).replace(/\/$/, "");

export const PROFILE = {
  name: "Harsh Panchal",
  firstName: "Harsh",
  title: "Full Stack Developer",
  roles: ["Full-Stack Developer", "MERN Stack Developer", "Frontend Developer", "Web Developer"],
  /** Short tags that cycle in the badge under the portrait. */
  badges: [
    "MERN Stack Developer",
    "React.js Developer",
    "Full Stack Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "AI Enthusiast",
    "UI/UX Explorer",
    "Python Developer",
  ],
  location: "Bhopal, Madhya Pradesh, India",
  hometown: "Bina, Madhya Pradesh",
  email: "harshpanchal031@gmail.com",
  tagline:
    "Transforming ideas into reality and crafting seamless digital experiences with code and creativity.",
  description:
    "Full Stack Developer based in Bhopal, building responsive, production-ready web applications with the MERN stack, from React interfaces to Node.js and Express APIs backed by MongoDB.",
  availability: "Full Stack Developer at Seagull Venture",
  resume: {
    href: "/resume/resume_7-26.pdf",
    downloadName: "Harsh-Panchal-Resume.pdf",
  },
  images: {
    portrait: "/images/profile/portrait.jpg",
    headshot: "/images/profile/headshot.png",
    logo: "/images/logo.jpg",
  },
  githubUsername: "HarshPanchalDev",
} as const;

export type SocialKey = "github" | "linkedin" | "x" | "instagram" | "facebook";

export const SOCIALS: { key: SocialKey; label: string; href: string; handle: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/HarshPanchalDev", handle: "HarshPanchalDev" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-panchal-/", handle: "harsh-panchal-" },
  { key: "x", label: "X (Twitter)", href: "https://x.com/harshpanchal031", handle: "@harshpanchal031" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/harshpanchal_____", handle: "@harshpanchal_____" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/harsh.panchal.98499", handle: "harsh.panchal.98499" },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
