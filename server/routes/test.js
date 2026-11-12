import { Router } from "express";
import TestResult from "../models/TestResult.js";
import { protect } from "../middleware/auth.js";

const router = Router();
const AREAS = ["logical", "numerical", "verbal", "creative", "technical"];

// POST /api/test/results  (save a result for the logged-in user)
router.post("/results", protect, async (req, res) => {
  try {
    const { scores } = req.body;
    if (!scores) return res.status(400).json({ message: "Scores are required" });

    const clean = {};
    for (const area of AREAS) {
      const value = Number(scores[area]);
      if (Number.isNaN(value) || value < 0 || value > 100) {
        return res.status(400).json({ message: `Invalid score for ${area}` });
      }
      clean[area] = Math.round(value);
    }

    const result = await TestResult.create({ user: req.user.id, scores: clean });
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/test/results/latest  (the newest result of the logged-in user)
router.get("/results/latest", protect, async (req, res) => {
  try {
    const result = await TestResult.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    if (!result) return res.status(404).json({ message: "No test taken yet" });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;