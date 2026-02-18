export type Project = {
  id: number;
  title: string;
  year: string;
  description: string;
  tags: string[];
  /** Path under /public or full URL. Use /images/projects/<slug>.png after running capture script. */
  image: string;
  alt: string;
  /** Live demo URL; "View Case Study" opens this. */
  url: string;
};
