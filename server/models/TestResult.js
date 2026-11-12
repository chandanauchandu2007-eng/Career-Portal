import mongoose from "mongoose";

const score = () => ({ type: Number, min: 0, max: 100, required: true });

const testResultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    scores: {
      logical: score(),
      numerical: score(),
      verbal: score(),
      creative: score(),
      technical: score(),
    },
  },
  { timestamps: true }
);

export default mongoose.model("TestResult", testResultSchema);