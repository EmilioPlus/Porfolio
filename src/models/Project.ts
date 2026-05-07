import { Schema, model, models, Document } from "mongoose";
import type { IProject } from "@/types/portfolio";

export interface IProjectDocument extends IProject, Document {}

const ProjectDetailsSchema = new Schema(
  {
    development:          { type: String, required: true },
    tools:                { type: String, required: true },
    whyAndBenefits:       { type: String, required: true },
    challengeAndSolution: { type: String, required: true },
  },
  { _id: false }
);

const ProjectSchema = new Schema<IProjectDocument>(
  {
    id:               { type: String, required: true, unique: true, trim: true },
    title:            { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true },
    type:             { type: String, required: true, trim: true },
    images:           [{ type: String, trim: true }],
    color:            { type: String, required: true, enum: ["accent", "purple"] },
    tech:             [{ type: String, trim: true }],
    details:          { type: ProjectDetailsSchema, required: true },
    order:            { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const Project =
  models.Project ?? model<IProjectDocument>("Project", ProjectSchema);
