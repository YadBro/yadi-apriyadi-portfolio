export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Profile {
  name: string;
  firstName: string;
  headline: string;
  roles: string[];
  location: string;
  status: string;
  email: string;
  siteUrl: string;
  cvUrl: string;
  cvFileName: string;
  summary: string;
  shortIntro: string;
  stats: Stat[];
  focus: string[];
  education: {
    degree: string;
    school: string;
    period: string;
  };
  socials: SocialLink[];
}

export interface Experience {
  id: string;
  company: string;
  shortName?: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory = "Commercial" | "Open Source" | "Archive";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** `contain` for brand artwork, `cover` for full screenshots */
  fit: "contain" | "cover";
  /** Background utility classes behind brand artwork */
  background?: string;
  unoptimized?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  client?: string;
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  outcomes: string[];
  links: ProjectLink[];
  image: ProjectImage;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: "frontend" | "mobile" | "backend" | "cloud" | "database" | "tools";
  description: string;
  skills: { name: string; level?: "Core" | "Foundational" }[];
}

export interface Certification {
  title: string;
  issuer: string;
  credentialId?: string;
  href?: string;
}

export interface Training {
  title: string;
  provider: string;
  period: string;
  description: string;
}
