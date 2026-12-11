export const SITE = {
  name: "Chan Boonpituck",
  brand: "CHAN.DEV",
  email: "chan.boonpituck@gmail.com",
  location: "Bangkok, Thailand",
  resumeUrl:
    "https://drive.google.com/file/d/1CxEr0buBKzw1SSPmVZMB9WHR3afySS2L/view?usp=sharing",
  repoUrl: "https://github.com/chenferniixx/chan-portfolio",
} as const;

export const CLONE_COMMAND = `git clone ${SITE.repoUrl}.git`;

export const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/chenferniixx", ariaLabel: "GitHub profile" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/chan-boonpituck-882863363",
    ariaLabel: "LinkedIn profile",
  },
] as const;
