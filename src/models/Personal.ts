import { Schema, model, models, Document } from "mongoose";
import type { IPersonal } from "@/types/portfolio";

export interface IPersonalDocument extends IPersonal, Document {}

const PersonalSchema = new Schema<IPersonalDocument>(
  {
    name:                   { type: String, required: true, trim: true },
    shortName:              { type: String, required: true, trim: true },
    title:                  { type: String, required: true, trim: true },
    subtitle:               { type: String, required: true, trim: true },
    location:               { type: String, required: true, trim: true },
    phone:                  [{ type: String, trim: true }],
    email:                  { type: String, required: true, trim: true, lowercase: true },
    linkedin:               { type: String, trim: true },
    github:                 { type: String, trim: true },
    roles:                  [{ type: String, trim: true }],
    bio:                    { type: String, required: true },
    yearsOfExperience:      { type: Number, required: true, min: 0 },
    projectsCompleted:      { type: Number, required: true, min: 0 },
    lighthouseImprovement:  { type: Number, required: true, min: 0 },
    devSpeedImprovement:    { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const Personal =
  models.Personal ?? model<IPersonalDocument>("Personal", PersonalSchema);
