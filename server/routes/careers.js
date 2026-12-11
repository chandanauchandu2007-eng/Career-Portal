import { Router } from "express";
import Career from "../models/Career.js";

const router = Router();

router.post("/recommend", async (req, res) => {
  try {
    const { scores = {}, interests = "" } = req.body;
    const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const careers = await Career.search({ stream: "", demand: "", minSalary: "", query: "" });

    if (!key) {
      const topArea = ["logical", "numerical", "verbal", "creative", "technical"]
        .sort((a, b) => (scores[b] || 0) - (scores[a] || 0))[0];
      return res.json({
        source: "local",
        recommendation: `Your strongest interest area is ${topArea}. Explore careers in this area and compare required skills, courses, and salary before choosing.`,
        careers: careers.slice(0, 5),
      });
    }

    const prompt = `Act as a career counselor for Indian students. Given these aptitude scores (0-100): ${JSON.stringify(scores)} and interests: "${interests}", recommend 3 suitable careers from this available list: ${JSON.stringify(careers.map((career) => ({ slug: career.slug, title: career.title, stream: career.stream, skills: career.skills })))}. Give a short reason, suggested course, and next step for each.`;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );
    if (!response.ok) throw new Error("Gemini request failed");
    const data = await response.json();
    res.json({
      source: "gemini",
      recommendation: data.candidates?.[0]?.content?.parts?.[0]?.text || "No recommendation returned.",
      careers: careers.slice(0, 5),
    });
  } catch (err) {
    console.error(err);
    res.status(502).json({ message: "AI career recommendation is unavailable" });
  }
});

// GET /api/careers?q=data&stream=technology&demand=high&minSalary=5
router.get("/", async (req, res) => {
  try {
    const { q, stream, demand, minSalary } = req.query;
    const filter = {
      stream: stream || "",
      demand: demand || "",
      minSalary: minSalary || "",
      query: q || "",
    };

    const careers = await Career.search(filter);
    res.json(careers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/careers/software-engineer
router.get("/:slug", async (req, res) => {
  try {
    const career = await Career.findBySlug(req.params.slug);
    if (!career) return res.status(404).json({ message: "Career not found" });
    res.json(career);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;