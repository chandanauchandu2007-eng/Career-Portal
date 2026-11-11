import { Router } from "express";
import Career from "../models/Career.js";

const router = Router();

// GET /api/careers?q=data&stream=technology&demand=high&minSalary=5
router.get("/", async (req, res) => {
  try {
    const { q, stream, demand, minSalary } = req.query;
    const filter = {};

    if (stream) filter.stream = stream;
    if (demand) filter.demand = demand;
    if (minSalary) filter.avgSalaryLPA = { $gte: Number(minSalary) };

    if (q) {
      const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(safe, "i");
      filter.$or = [
        { "title.en": rx },
        { "title.hi": rx },
        { "title.kn": rx },
        { "summary.en": rx },
        { skills: rx },
      ];
    }

    const careers = await Career.find(filter).sort({ "title.en": 1 });
    res.json(careers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/careers/software-engineer
router.get("/:slug", async (req, res) => {
  try {
    const career = await Career.findOne({ slug: req.params.slug });
    if (!career) return res.status(404).json({ message: "Career not found" });
    res.json(career);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;