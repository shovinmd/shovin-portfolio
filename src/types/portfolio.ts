export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score?: string;
  status: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  period: string;
  location: string;
  type: "Founder" | "Research" | "Engineering";
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  tagline: string;
  roles: string[];
  summary: string;
  bio: string[];
  location: string;
  availability: string;
  email: string;
  phone: string;
  portrait: string;
  resumeUrl: string;
  resumeFilename: string;
  stats: Array<{ label: string; value: string; detail: string }>;
  languages: Array<{ name: string; level: string }>;
  socials: SocialLink[];
  education: EducationItem[];
  experience: ExperienceItem[];
}

export type SkillCategoryId =
  | "all"
  | "languages"
  | "frontend"
  | "backend"
  | "cloud"
  | "ai"
  | "iot";

export interface SkillItem {
  name: string;
  level: number;
  tag: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, "all">;
  title: string;
  description: string;
  accent: string;
  skills: SkillItem[];
}

export type ProjectCategory = "All" | "Full-Stack" | "AI & CV" | "IoT & Robotics";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  status: string;
  featured: boolean;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: Array<{ label: string; value: string }>;
  technologies: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
  paperUrl?: string;
  relatedRepos?: Array<{ label: string; url: string }>;
  badge?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: "Publication" | "Convention" | "Hackathon";
  identifier?: string;
  description: string;
  highlight: string;
  url?: string;
  urlLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: "AI" | "Cloud" | "GenAI";
  credentialType: string;
  summary: string;
  badges?: string[];
  url: string;
}
