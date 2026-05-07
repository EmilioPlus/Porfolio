import { Schema, model, models, Document } from "mongoose";
import type { ISkillCategory } from "@/types/portfolio";

export interface ISkillCategoryDocument extends ISkillCategory, Document {}

const SkillSchema = new Schema(
  {
    name:  { type: String, required: true, trim: true },
    level: { type: Number, required: true, min: 0, max: 100 },
  },
  { _id: false }
);

const SkillCategorySchema = new Schema<ISkillCategoryDocument>(
  {
    id:     { type: String, required: true, unique: true, trim: true },
    title:  { type: String, required: true, trim: true },
    icon:   { type: String, required: true },
    skills: { type: [SkillSchema], default: [] },
    order:  { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const SkillCategory =
  models.SkillCategory ??
  model<ISkillCategoryDocument>("SkillCategory", SkillCategorySchema);
