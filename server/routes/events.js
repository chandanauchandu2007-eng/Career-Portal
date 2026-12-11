import { Router } from "express";
import Event from "../models/Event.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = Router();
const TYPES = ["exam", "scholarship", "placement"];

// GET /api/events?type=exam  (upcoming events, public)
router.get("/", async (req, res) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const type = req.query.type;
    if (type && !TYPES.includes(type)) {
      return res.status(400).json({ message: "Invalid type" });
    }

    const events = await Event.findUpcoming(startOfToday, type);
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/events  (only institutions and counselors)
router.post("/", protect, requireRole("institution", "counselor"), async (req, res) => {
  try {
    const { title, type, date } = req.body;
    if (!title || !type || !date) {
      return res.status(400).json({ message: "Title, type and date are required" });
    }
    if (!TYPES.includes(type)) {
      return res.status(400).json({ message: "Invalid type" });
    }
    const when = new Date(date);
    if (Number.isNaN(when.getTime())) {
      return res.status(400).json({ message: "Invalid date" });
    }
    const event = await Event.create({ title: String(title).trim().slice(0, 120), type, date: when });
    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;