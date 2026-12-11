import type { Project } from "@/types/project";

export const NAV_LINKS = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Connect" },
] as const;

export const RESUME_URL =
  "https://drive.google.com/file/d/1CxEr0buBKzw1SSPmVZMB9WHR3afySS2L/view?usp=sharing";

export const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/chenferniixx", ariaLabel: "GitHub profile" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/chan-boonpituck-882863363",
    ariaLabel: "LinkedIn profile",
  },
] as const;

export const CONTACT_SUBJECT_OPTIONS = [
  "Portfolio feedback",
  "Job opportunity",
  "Collaboration",
  "Just saying hi!",
] as const;

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Admin Dashboard",
    year: "2026",
    description:
      "Production-ready admin template: sign-in, user/product management, and analytics. Built with Next.js and Tailwind.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/images/projects/project1.png",
    alt: "Admin Dashboard sign-in and management interface",
    url: "https://admin-dashboard-demo-cyan.vercel.app/",
  },
  {
    id: 2,
    title: "Falling Block Game",
    year: "2026",
    description:
      "Browser-based falling block game with score, levels, and keyboard controls. Play with arrow keys and space.",
    tags: ["TypeScript", "HTML5", "CSS"],
    image: "/images/projects/project2.png",
    alt: "Falling Block game start screen with score and controls",
    url: "https://falling-block-game-six.vercel.app/",
  },
];

export const REPO_URL = "https://github.com/chenferniixx/chan-portfolio";
export const CLONE_COMMAND = `git clone ${REPO_URL}.git`;
