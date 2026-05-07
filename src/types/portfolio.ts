// ─── Shared TypeScript Interfaces ────────────────────────────────────────────
// Single source of truth for all portfolio type definitions.
// Used by Mongoose models, API routes, and React components.

export interface IPersonal {
  name: string;
  shortName: string;
  title: string;
  subtitle: string;
  location: string;
  phone: string[];
  email: string;
  linkedin: string;
  github: string;
  roles: string[];
  bio: string;
  yearsOfExperience: number;
  projectsCompleted: number;
  lighthouseImprovement: number;
  devSpeedImprovement: number;
}

export interface IExperience {
  id: string;
  role: string;
  company: string;
  companyNote: string;
  period: string;
  type: "Full-time" | "Freelance" | "Part-time";
  highlights: string[];
  tags: string[];
  color: "accent" | "purple";
  order: number;
}

export interface ISkill {
  name: string;
  level: number;
}

export interface ISkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: ISkill[];
  order: number;
}

export interface ITechStack {
  name: string;
  icon: string;
  order: number;
}

export interface IEducation {
  degree: string;
  institution: string;
  year: string;
  icon: string;
  order: number;
}

export interface ILanguage {
  name: string;
  flag: string;
  level: string;
  percent: number;
}

export interface IStat {
  value: string;
  label: string;
  icon: string;
  order: number;
}

export interface IProjectDetails {
  development: string;
  tools: string;
  whyAndBenefits: string;
  challengeAndSolution: string;
}

export interface IProject {
  id: string;
  title: string;
  shortDescription: string;
  type: string;
  images: string[];
  color: "accent" | "purple";
  tech: string[];
  details: IProjectDetails;
  order: number;
}

// ─── Serializable versions (for passing from Server → Client components) ──────
// MongoDB documents include _id and __v; these types omit them for clean props.

export type PersonalData = Omit<IPersonal, never>;
export type ExperienceData = IExperience & { _id?: string };
export type SkillCategoryData = ISkillCategory & { _id?: string };
export type EducationData = IEducation & { _id?: string };
export type ProjectData = IProject & { _id?: string };
export type StatData = IStat & { _id?: string };
export type TechStackData = ITechStack & { _id?: string };

export interface PortfolioData {
  personal: PersonalData;
  experiences: ExperienceData[];
  skillCategories: SkillCategoryData[];
  education: EducationData[];
  projects: ProjectData[];
  stats: StatData[];
  techStack: TechStackData[];
}
