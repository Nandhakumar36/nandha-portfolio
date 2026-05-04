// ─── Profile Data Types ───────────────────────────────────────────────────────

export interface Skill {
  name: string;
  level?: number; // 0–100
}

export interface SkillCategory {
  label: string;
  icon: string;
  items: Skill[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location?: string;
  highlights: string[];
  tech?: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  image?: string;
}

export interface Socials {
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatar?: string;
  skills: Record<string, Skill[]>;
  skillCategories: SkillCategory[];
  experience: ExperienceItem[];
  projects: Project[];
  socials: Socials;
  resumeUrl?: string;
}

// ─── GitHub API Types ─────────────────────────────────────────────────────────

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
}

// ─── App State Types ──────────────────────────────────────────────────────────

export type Theme = 'dark' | 'light';

export type NavSection =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'contact';

export interface AppState {
  theme: Theme;
  activeSection: NavSection;
  isNavOpen: boolean;
  githubRepos: GithubRepo[];
  isLoadingRepos: boolean;
  // Actions
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setActiveSection: (section: NavSection) => void;
  setNavOpen: (open: boolean) => void;
  fetchGithubRepos: (username: string) => Promise<void>;
}
