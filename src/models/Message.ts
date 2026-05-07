import { Schema, model, models, Document } from "mongoose";

export interface IMessage extends Document {
  name: string;
  email: string;
  company?: string;
  message: string;
  createdAt: Date;
  read: boolean;
}

const MessageSchema = new Schema<IMessage>(
  {
    name:    { type: String, required: true, trim: true, maxlength: 120 },
    email:   { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, trim: true, maxlength: 200 },
    message: { type: String, required: true, maxlength: 2000 },
    read:    { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Avoid model re-registration in Next.js hot reload
export const Message = models.Message ?? model<IMessage>("Message", MessageSchema);
