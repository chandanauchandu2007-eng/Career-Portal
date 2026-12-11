import mongoose from "mongoose";

const text = () => ({
  en: { type: String, required: true },
  hi: { type: String },
  kn: { type: String },
});

const eventSchema = new mongoose.Schema(
  {
    title: text(),
    type: { type: String, enum: ["exam", "scholarship", "placement"], required: true },
    date: { type: Date, required: true }, // the deadline or event date
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);