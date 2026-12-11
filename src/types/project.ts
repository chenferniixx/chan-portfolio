export type Project = {
  id: number;
  title: string;
  year: string;
  description: string;
  tags: string[];
  /** Path under /public (e.g. /images/projects/<slug>.png) or a full URL. */
  image: string;
  alt: string;
  /** Live demo URL; "View Case Study" opens this. */
  url: string;
};
