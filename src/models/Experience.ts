import { Schema, model, models, Document } from "mongoose";
import type { IExperience } from "@/types/portfolio";

export interface IExperienceDocument extends IExperience, Document {}

const ExperienceSchema = new Schema<IExperienceDocument>(
  {
    id:          { type: String, required: true, unique: true, trim: true },
    role:        { type: String, required: true, trim: true },
    company:     { type: String, required: true, trim: true },
    companyNote: { type: String, default: "", trim: true },
    period:      { type: String, required: true, trim: true },
    type:        { type: String, required: true, enum: ["Full-time", "Freelance", "Part-time"] },
    highlights:  [{ type: String, trim: true }],
    tags:        [{ type: String, trim: true }],
    color:       { type: String, required: true, enum: ["accent", "purple"] },
    order:       { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const Experience =
  models.Experience ?? model<IExperienceDocument>("Experience", ExperienceSchema);
