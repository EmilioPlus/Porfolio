// ─── Home Page (Server Component) ─────────────────────────────────────────────
// Fetches all portfolio data from MongoDB in a single parallel batch,
// then passes it as props to each Client Component section.
// force-dynamic prevents Next.js from trying to pre-render at build time,
// which would fail without a live DB connection.

export const dynamic = "force-dynamic";

import fs from "fs";
import path from "path";
import { getAllPortfolioData } from "@/lib/portfolio-service";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default async function Home() {
  // Fetch all data from MongoDB
  let data;
  try {
    data = await getAllPortfolioData();
    if (!data.personal) {
      throw new Error("DB empty");
    }
  } catch (err) {
    console.error("MongoDB failed, attempting local backup...", err);
    try {
      // Option B: Vercel Environment Variable
      if (process.env.FALLBACK_DATA) {
        data = JSON.parse(process.env.FALLBACK_DATA);
      } else {
        // Attempt to read the local backup file
        const backupPath = path.join(process.cwd(), "portfolio-backup.json");
        const fileData = fs.readFileSync(backupPath, "utf-8");
        data = JSON.parse(fileData);
      }
    } catch (fallbackErr) {
      // If neither the env var nor the file exists (e.g. in production without the variable)
      return (
        <div style={{ padding: "100px", textAlign: "center", color: "var(--text-secondary)" }}>
          <h1>Error de Conexión</h1>
          <p>No se pudieron cargar los datos del portafolio desde la base de datos ni existe un respaldo local.</p>
        </div>
      );
    }
  }

  return (
    <>
      {/* Ambient background effects */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />

      {/* Navigation */}
      <Navbar email={data.personal.email} />

      {/* Main content — each section receives its slice of data as props */}
      <main>
        <HeroSection personal={data.personal} stats={data.stats} />
        <AboutSection personal={data.personal} techStack={data.techStack} />
        <ExperienceSection experiences={data.experiences} />
        <SkillsSection skillCategories={data.skillCategories} />
        <ProjectsSection projects={data.projects} />
        <EducationSection education={data.education} />
        <ContactSection personal={data.personal} />
      </main>

      {/* Footer */}
      <Footer personal={data.personal} />
    </>
  );
}
