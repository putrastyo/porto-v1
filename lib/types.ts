export interface NavLink {
  label: string;
  href: string;
}

export interface ProfileLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  cv: string;
  headline: string[];
  intro: string;
  education: {
    school: string;
    program: string;
    period: string;
  };
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  context: string;
  role: string;
  description: string;
  challenge: string;
  contribution: string;
  stack: string[];
  links: ProjectLink[];
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface Achievement {
  year: string;
  result: string;
  competition: string;
  organizer: string;
}
