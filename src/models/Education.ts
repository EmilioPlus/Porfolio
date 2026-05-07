import { Schema, model, models, Document } from "mongoose";
import type { IEducation } from "@/types/portfolio";

export interface IEducationDocument extends IEducation, Document {}

const EducationSchema = new Schema<IEducationDocument>(
  {
    degree:      { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    year:        { type: String, required: true, trim: true },
    icon:        { type: String, required: true },
    order:       { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const Education =
  models.Education ?? model<IEducationDocument>("Education", EducationSchema);
