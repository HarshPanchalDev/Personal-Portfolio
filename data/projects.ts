export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  features: string[];
  github: string;
  live?: string;
  featured?: boolean;
}

const GH = "https://github.com/HarshPanchalDev";

/**
 * Projects migrated from the original portfolio. Descriptions, stacks and
 * links were verified against the public GitHub repositories (Dec 2026).
 */
export const projects: Project[] = [
  {
    slug: "imessage",
    title: "iMessage Chat",
    tagline: "Real-time full-stack chat application",
    description:
      "A realtime chat application built on the MERN stack. Users can register, log in and talk to each other instantly over WebSockets.",
    image: "/images/projects/imessage-chat.jpg",
    imageAlt: "Cover image for iMessage Chat: hands typing on a laptop",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    features: [
      "Live messaging over Socket.io",
      "Secure registration and login",
      "Image sharing in conversations",
      "Responsive interface",
    ],
    github: `${GH}/iMessage`,
    live: "https://imessage-awy6.onrender.com/",
    featured: true,
  },
  {
    slug: "shopnest",
    title: "ShopNest",
    tagline: "Full-stack e-commerce platform",
    description:
      "A professionally engineered e-commerce platform with a React storefront and an Express and MongoDB backend.",
    image: "/images/projects/shopnest.jpg",
    imageAlt: "Cover image for ShopNest: online shopping illustration with laptop, phone and cart",
    stack: ["React", "Node.js", "Express", "MongoDB", "SCSS"],
    features: [
      "React single-page storefront",
      "RESTful Express API",
      "MongoDB persistence",
      "Deployed full-stack on Render",
    ],
    github: `${GH}/shoppy-globe`,
    live: "https://shoppy-globe-zqas.onrender.com/",
    featured: true,
  },
  {
    slug: "fast-react-pizza",
    title: "Fast React Pizza",
    tagline: "Pizza ordering app with order tracking",
    description:
      "A modern pizza ordering application. Users browse the menu, manage their cart, place orders and track them with a unique order ID.",
    image: "/images/projects/fast-react-pizza.jpg",
    imageAlt: "Cover image for Fast React Pizza",
    stack: ["React", "React Router", "Redux Toolkit", "Tailwind CSS"],
    features: [
      "Menu browsing and cart management",
      "Order placement flow",
      "Track existing orders by ID",
      "Global state with Redux Toolkit",
    ],
    github: `${GH}/Fast-React-App`,
    featured: true,
  },
  {
    slug: "auth-system",
    title: "Authentication System",
    tagline: "Production-style auth and authorization",
    description:
      "A complete authentication and authorization system following modern security standards and a real-world backend architecture.",
    image: "/images/projects/auth-system.jpg",
    imageAlt: "Cover image for the Authentication System: laptop showing a security shield",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
    features: [
      "JWT-based authentication",
      "Authentication and authorization flows",
      "Express and MongoDB backend",
      "Tailwind-styled React frontend",
    ],
    github: `${GH}/Authentication-System`,
    featured: true,
  },
  {
    slug: "weather-app",
    title: "Weather App",
    tagline: "Real-time weather by city",
    description:
      "Search any city and get real-time temperature, humidity, wind speed and conditions from the OpenWeatherMap API.",
    image: "/images/projects/weather-app.jpg",
    imageAlt: "Cover image for the Weather App",
    stack: ["HTML", "CSS", "JavaScript", "OpenWeatherMap API"],
    features: ["City search", "Live weather data", "Responsive layout"],
    github: `${GH}/Weather-App`,
    live: "https://harshpanchaldev.github.io/Weather-App/",
  },
  {
    slug: "registration-system",
    title: "Student Registration System",
    tagline: "CRUD records with localStorage",
    description:
      "A responsive registration system with form validation, record editing and deleting, and localStorage persistence.",
    image: "/images/projects/registration-system.jpg",
    imageAlt: "Cover image for the Student Registration System: code editor on a large monitor",
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    features: ["Form validation", "Edit and delete records", "Persistent storage"],
    github: `${GH}/student-registration-system`,
    live: "https://harshpanchaldev.github.io/student-registration-system/",
  },
  {
    slug: "learning-hub",
    title: "Learning Hub",
    tagline: "A one-stop platform for learners",
    description:
      "An online learning platform that organises study materials, including notes, quizzes and lectures, in one place.",
    image: "/images/projects/learning-hub.jpg",
    imageAlt: "Cover image for Learning Hub",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Notes", "Quizzes", "Lectures"],
    github: `${GH}/Learning-Hub`,
    live: "https://harshpanchaldev.github.io/Learning-Hub/",
  },
  {
    slug: "trends-mart",
    title: "Trends Mart",
    tagline: "E-commerce storefront UI",
    description:
      "An e-commerce website focused on a clean UI and smooth interactivity.",
    image: "/images/projects/trends-mart.jpg",
    imageAlt: "Cover image for Trends Mart: desktop computer under neon lighting",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Clean storefront UI", "Smooth interactions"],
    github: `${GH}/trendsmart`,
    live: "https://harshpanchaldev.github.io/trendsmart/",
  },
  {
    slug: "tic-tac-toe",
    title: "Tic Tac Toe",
    tagline: "Local two-player browser game",
    description: "A fun, interactive Tic-Tac-Toe game to play against a friend on the same device.",
    image: "/images/projects/tic-tac-toe.jpg",
    imageAlt: "Cover image for Tic Tac Toe: two players holding game controllers",
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Two-player local mode", "Interactive game board"],
    github: `${GH}/Tic-Tac-Toe`,
    live: "https://harshpanchaldev.github.io/Tic-Tac-Toe/",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
