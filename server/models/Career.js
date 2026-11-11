import mongoose from "mongoose";

// Text that exists in three languages
const text = () => ({
  en: { type: String, required: true },
  hi: { type: String },
  kn: { type: String },
});

const careerSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: text(),
    summary: text(),
    stream: {
      type: String,
      enum: ["science", "commerce", "arts", "technology", "government"],
      required: true,
    },
    avgSalaryLPA: { type: Number }, // approximate starting salary, lakh rupees per year
    demand: { type: String, enum: ["high", "medium", "low"] },
    duration: { type: String },
    skills: [String],
    exams: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Career", careerSchema);