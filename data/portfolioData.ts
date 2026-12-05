import content from "./portfolioData.json";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  featured: boolean;
  category: "Full-Stack" | "Frontend" | "Backend" | "Mobile";
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  architecture?: {
    frontend: string;
    backend: string;
    database: string;
    storage: string;
  };
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level?: string; highlight?: boolean }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    preferredName: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    availability: string;
    stats: { label: string; value: string }[];
  };
  featuredProject: Project;
  otherProjects: Project[];
  skillCategories: SkillCategory[];
  journey: ExperienceItem[];
}

export const portfolioData = content as PortfolioData;
