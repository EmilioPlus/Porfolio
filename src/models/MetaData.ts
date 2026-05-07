import { Schema, model, models, Document } from "mongoose";
import type { IStat, ITechStack } from "@/types/portfolio";

// ─── Stat ─────────────────────────────────────────────────────────────────────

export interface IStatDocument extends IStat, Document {}

const StatSchema = new Schema<IStatDocument>(
  {
    value: { type: String, required: true },
    label: { type: String, required: true, trim: true },
    icon:  { type: String, required: true },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const Stat = models.Stat ?? model<IStatDocument>("Stat", StatSchema);

// ─── TechStack ────────────────────────────────────────────────────────────────

export interface ITechStackDocument extends ITechStack, Document {}

const TechStackSchema = new Schema<ITechStackDocument>(
  {
    name:  { type: String, required: true, trim: true },
    icon:  { type: String, required: true },
    order: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const TechStack =
  models.TechStack ?? model<ITechStackDocument>("TechStack", TechStackSchema);
