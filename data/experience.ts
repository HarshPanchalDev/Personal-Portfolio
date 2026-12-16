export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  /** Location, if known. */
  location?: string;
  /** Engagement type, if known (e.g. Internship). */
  type?: string;
  /** Mark the role you currently hold. */
  current?: boolean;
  points: string[];
  skills?: string[];
}

export interface EducationItem {
  degree: string;
  field?: string;
  institution: string;
  board?: string;
  period: string;
  level: "Postgraduate" | "Undergraduate" | "Higher Secondary" | "Secondary";
}

export interface Certification {
  title: string;
  issuer: string;
  description: string;
  href: string;
}

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "Seagull Venture",
    period: "Aug 2026 – Present",
    location: "Bhopal, India",
    type: "Full-time",
    current: true,
    points: [
      "Handle both frontend and backend development, taking features from UI design through to API and database implementation.",
      "Build responsive, reusable React interfaces and integrate them with RESTful APIs developed in Node.js and Express.",
      "Design and maintain MongoDB data models, authentication flows and server-side validation for reliable, secure applications.",
      "Collaborate with the team on requirements, code reviews, debugging and deployments, keeping the codebase clean and maintainable.",
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "Git"],
  },
  {
    role: "Full Stack Development with AI Trainee",
    company: "Internshala",
    period: "Jun 2025 – Jan 2026",
    location: "Remote",
    type: "Training",
    points: [
      "Developed and deployed full-stack web applications with the MERN stack (React.js, Node.js, Express.js and MongoDB), following industry-standard practices and clean-code principles.",
      "Built RESTful APIs, implemented secure authentication workflows, managed databases and created responsive interfaces with a focus on performance and usability.",
    ],
    skills: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "JWT"],
  },
  {
    role: "Full Stack Web Development Intern",
    company: "Edureka!",
    period: "Jul 2023 – Feb 2024",
    location: "Bhopal, India",
    type: "Internship",
    points: [
      "Worked on real-world web projects, building responsive applications with modern frontend and backend technologies across full-stack workflows.",
      "Collaborated with mentors to understand requirements, debug issues and improve functionality while following industry-standard coding practices.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Applications",
    field: "MCA",
    institution: "SAGE University, Bhopal",
    period: "2022 – 2024",
    level: "Postgraduate",
  },
  {
    degree: "Bachelor of Science",
    field: "Computer Science",
    institution: "Technocrats Institute of Commerce & Sciences, Bhopal",
    period: "2019 – 2022",
    level: "Undergraduate",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "Higher Secondary School",
    board: "Board of Secondary Education, Madhya Pradesh",
    period: "2018 – 2019",
    level: "Higher Secondary",
  },
  {
    degree: "Secondary (Class X)",
    institution: "Gyanodaya SMVM Secondary School",
    board: "Central Board of Secondary Education (CBSE)",
    period: "2015 – 2016",
    level: "Secondary",
  },
];

export const certifications: Certification[] = [
  {
    title: "Full Stack Development Training",
    issuer: "Internshala Trainings · NSDC",
    description: "Full Stack Development training in association with the National Skill Development Corporation.",
    href: "/certificates/internshala-full-stack.pdf",
  },
  {
    title: "Full Stack Development Internship",
    issuer: "Edureka!",
    description: "Built responsive full-stack web applications during a hands-on internship.",
    href: "/certificates/edureka-internship.pdf",
  },
  {
    title: "Designing Web Pages Using HTML and CSS",
    issuer: "Internshala Trainings",
    description: "Static pages, CSS styling, advanced CSS and responsive design with Tailwind CSS.",
    href: "/certificates/html-css-web-design.pdf",
  },
  {
    title: "Git and GitHub: Mastering Version Control",
    issuer: "Internshala Trainings · Skill India · NSDC",
    description: "Version control workflows with Git and collaboration on GitHub.",
    href: "/certificates/git-github.pdf",
  },
  {
    title: "Full Stack Development: Let's Begin",
    issuer: "Internshala Trainings",
    description: "Introduction to full-stack development and getting started with Visual Studio Code.",
    href: "/certificates/full-stack-lets-begin.pdf",
  },
  {
    title: "Backend Web Development",
    issuer: "Google Developer Student Clubs · KIIT",
    description: "Backend development using JavaScript, Node.js and Express.",
    href: "/certificates/google-gdsc-backend.pdf",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    description: "AWS Academy Graduate: core cloud concepts, services and architecture.",
    href: "/certificates/aws-cloud-foundations.pdf",
  },
  {
    title: "Data Analytics Virtual Experience",
    issuer: "Deloitte · Forage",
    description: "Hands-on data cleaning and visualisation in a job simulation.",
    href: "/certificates/deloitte-data-analytics.pdf",
  },
  {
    title: "Basics of Cybersecurity",
    issuer: "iNurture Education Solutions",
    description: "Foundations of cybersecurity concepts and practices.",
    href: "/certificates/cyber-security.pdf",
  },
  {
    title: "National Workshop on Emerging Technologies",
    issuer: "MANIT (NIT Bhopal) · TEQIP",
    description: "Workshop on emerging technologies for synthesis and nanostructured materials.",
    href: "/certificates/manit-workshop.jpg",
  },
  {
    title: "Certificate of Participation",
    issuer: "Department of Biotechnology, Govt. of India",
    description: "Participation in an event sponsored by the Ministry of Science and Technology.",
    href: "/certificates/dbt-biotechnology.jpg",
  },
];
