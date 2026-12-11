import type { Project } from "@/types/project";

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
