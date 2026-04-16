import { Project, Experience, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart functionality, payment integration, and a responsive dashboard.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Tailwind", "Node.js", "Stripe"],
    githubUrl: "https://github.com",
    liveUrl: "https://amazon.com"
  },
  {
    id: 2,
    title: "AI Content Generator",
    description: "Leveraging Gemini API to generate creative blog posts and social media content based on user prompts.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Gemini AI", "Vite", "Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://gemini.google"
  },
  {
    id: 3,
    title: "Task Management App",
    description: "A collaborative tool for teams to manage projects, assign tasks, and track progress in real-time.",
    image: "https://picsum.photos/seed/tasks/800/600",
    tags: ["TypeScript", "React", "Firebase", "Tailwind"],
    githubUrl: "https://github.com",
    liveUrl: "https://taskmanager.app"
  }
];

export const EXPERIENCES: Experience[] =  [
  {
    id: 1,
    company: "Arowwai Industries",
    position: "Financial Analyst",
    period: "2025 - Present",
    description: "Created financial models to guide investment decisions and presented monthly reports to senior leadership."
  },
  {
    id: 2,
    company: "Arowwai Industries",
    position: "Budget Analyst",
    period: "2021 - 2023",
    description: "Reduced departmental overspending by 10% and maintained quarterly financial reports."
  },
  {
    id: 3,
    company: "Fauget Industries",
    position: "Office Assistant",
    period: "2022 - 2023",
    description: "Handled phone and email correspondence, filing systems, and administrative support."
  }
];

export const SKILLS: Skill[] = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Docker", category: "Tools" },
  { name: "Git", category: "Tools" },
  { name: "Excel", category: "Tools" },
  { name: "Forecasting", category: "Tools" },
  { name: "Budgeting", category: "Tools" }
];
