// ─── Portfolio Service ────────────────────────────────────────────────────────
// Centralized data-access layer. All DB reads go through here.
// Used by Server Components (page.tsx) and API route handlers.

import { connectDB } from "@/lib/mongodb";
import { Personal } from "@/models/Personal";
import { Experience } from "@/models/Experience";
import { SkillCategory } from "@/models/SkillCategory";
import { Education } from "@/models/Education";
import { Project } from "@/models/Project";
import { Stat, TechStack } from "@/models/MetaData";
import type {
  PortfolioData,
  PersonalData,
  ExperienceData,
  SkillCategoryData,
  EducationData,
  ProjectData,
  StatData,
  TechStackData,
} from "@/types/portfolio";

// Helper to convert a Mongoose doc to a plain JS object safe for props
function toPlain<T>(doc: T): T {
  return JSON.parse(JSON.stringify(doc));
}

// ─── Individual fetchers ──────────────────────────────────────────────────────

export async function getPersonal(): Promise<PersonalData | null> {
  await connectDB();
  const doc = await Personal.findOne().lean();
  return doc ? toPlain(doc as PersonalData) : null;
}

export async function getExperiences(): Promise<ExperienceData[]> {
  await connectDB();
  const docs = await Experience.find().sort({ order: 1 }).lean();
  return toPlain(docs as ExperienceData[]);
}

export async function getSkillCategories(): Promise<SkillCategoryData[]> {
  await connectDB();
  const docs = await SkillCategory.find().sort({ order: 1 }).lean();
  return toPlain(docs as SkillCategoryData[]);
}

export async function getEducation(): Promise<EducationData[]> {
  await connectDB();
  const docs = await Education.find().sort({ order: 1 }).lean();
  return toPlain(docs as EducationData[]);
}

export async function getProjects(): Promise<ProjectData[]> {
  await connectDB();
  const docs = await Project.find().sort({ order: 1 }).lean();
  return toPlain(docs as ProjectData[]);
}

export async function getStats(): Promise<StatData[]> {
  await connectDB();
  const docs = await Stat.find().sort({ order: 1 }).lean();
  return toPlain(docs as StatData[]);
}

export async function getTechStack(): Promise<TechStackData[]> {
  await connectDB();
  const docs = await TechStack.find().sort({ order: 1 }).lean();
  return toPlain(docs as TechStackData[]);
}

// ─── Aggregate fetcher (all data in one round-trip batch) ─────────────────────

export async function getAllPortfolioData(): Promise<PortfolioData> {
  await connectDB();

  const [personal, experiences, skillCategories, education, projects, stats, techStack] =
    await Promise.all([
      Personal.findOne().lean(),
      Experience.find().sort({ order: 1 }).lean(),
      SkillCategory.find().sort({ order: 1 }).lean(),
      Education.find().sort({ order: 1 }).lean(),
      Project.find().sort({ order: 1 }).lean(),
      Stat.find().sort({ order: 1 }).lean(),
      TechStack.find().sort({ order: 1 }).lean(),
    ]);

  return toPlain({
    personal: personal as PersonalData,
    experiences: experiences as ExperienceData[],
    skillCategories: skillCategories as SkillCategoryData[],
    education: education as EducationData[],
    projects: projects as ProjectData[],
    stats: stats as StatData[],
    techStack: techStack as TechStackData[],
  });
}
