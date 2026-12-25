export const profile = {
  name: "Hariom Pathak",
  firstName: "Hariom",
  lastName: "Pathak",
  role: "Full-Stack Developer",
  tagline: "Diploma in Information Technology — Year 2",
  college: "Silver Oak University, Ahmedabad",
  location: "India",
  email: "hariomhpathak@gmail.com",
  availability: "Open to internships & collaborations",
  bio: [
    "I'm Hariom Pathak, a second-year Diploma in Information Technology student at Silver Oak University, Ahmedabad, who loves turning ideas into fast, minimal products for the web.",
    "My stack is modern JavaScript — Next.js, React and TypeScript — and I care about the details: typography, motion, performance and pixel-perfect responsive layouts.",
  ],
  currently: [
    "Pursuing Diploma in IT (2nd year)",
    "Shipping with Next.js + TypeScript",
    "Learning system design & backend",
    "Open to internships",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/hariompathak50339" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hariom-pathak" },
  { label: "X", href: "https://x.com/HariomHpathak" },
];

export const stats = [
  { value: "02", label: "Year of Diploma in IT" },
  { value: "10+", label: "Technologies in the toolbox" },
];

export type SkillGroup = {
  title: string;
  index: string;
  skills: { name: string; level: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    index: "01",
    skills: [
      { name: "Next.js", level: "Proficient" },
      { name: "React", level: "Proficient" },
      { name: "TypeScript", level: "Proficient" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Framer Motion", level: "Proficient" },
    ],
  },
  {
    title: "Languages",
    index: "02",
    skills: [
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Proficient" },
      { name: "Python", level: "Familiar" },
      { name: "C", level: "Familiar" },
      { name: "HTML / CSS", level: "Advanced" },
    ],
  },
  {
    title: "Tools & Platform",
    index: "03",
    skills: [
      { name: "Git & GitHub", level: "Proficient" },
      { name: "Vercel", level: "Proficient" },
      { name: "Node.js", level: "Familiar" },
      { name: "REST APIs", level: "Proficient" },
      { name: "Figma", level: "Familiar" },
    ],
  },
];

export type Project = {
  title: string;
  index: string;
  year: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
  status: "Live" | "In progress" | "Concept";
};

export const projects: Project[] = [
  {
    title: "Intervexa",
    index: "01",
    year: "2026",
    description:
      "An AI-powered interview preparation platform for realistic written and voice-based mock interviews. Tailors questions to your role, difficulty, company and resume, scores answers across six evaluation dimensions, and turns results into model answers, a 7-day improvement roadmap and a downloadable PDF report — with resume analysis and practice in English, Hindi and Gujarati.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "AI", "Voice AI"],
    live: "https://intervexa.hariompathak.in",
    status: "Live",
  },
  {
    title: "PromptKit",
    index: "02",
    year: "2026",
    description:
      "Turn a plain-English idea into a structured, copy-ready coding prompt. Pick a model, stack and project type, and PromptKit builds a goal-first spec with core features, edge cases and output rules — bring your own Groq API key; everything stays in your browser.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Groq API", "AI Prompting"],
    live: "https://promptkit.hariompathak.in",
    status: "Live",
  },
];

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export const journey: Milestone[] = [
  {
    year: "2024",
    title: "Started Diploma in IT — Silver Oak University",
    description:
      "Began my Diploma in Information Technology at Silver Oak University, Ahmedabad — foundations in C programming, computer fundamentals, HTML/CSS and how the web actually works.",
  },
  {
    year: "2025",
    title: "Went all-in on modern JavaScript",
    description:
      "React, Next.js and TypeScript. Learned by building — components, routing, APIs, deployments on Vercel.",
  },
  {
    year: "2026",
    title: "Second year — building foundations",
    description:
      "Currently in 2nd year of Diploma in IT, learning backend basics with Node.js and databases, and looking for internship opportunities to learn on real projects.",
  },
];

export const marqueeItems = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Git & GitHub",
  "Vercel",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];
