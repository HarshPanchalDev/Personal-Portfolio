import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa6";
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiRender,
  SiSass,
  SiSocketdotio,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { Braces, Cloud, Database, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, IconType | LucideIcon> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  "React Router": SiReactrouter,
  "Redux Toolkit": SiRedux,
  "Tailwind CSS": SiTailwindcss,
  SCSS: SiSass,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  "REST APIs": Braces,
  JWT: SiJsonwebtokens,
  "Socket.io": SiSocketdotio,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Java: FaJava,
  PHP: SiPhp,
  Python: SiPython,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": VscVscode,
  Figma: SiFigma,
  Vercel: SiVercel,
  Render: SiRender,
  localStorage: Database,
  "OpenWeatherMap API": Cloud,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Globe;
  return <Icon aria-hidden className={className} />;
}
