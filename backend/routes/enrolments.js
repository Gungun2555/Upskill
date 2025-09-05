import express from "express";
import Enrolment from "../models/Enrolment.js";

const router = express.Router();

// Create enrolment
router.post("/", async (req, res) => {
  try {
    const { name, email, course } = req.body;
    if (!name || !email || !course) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const enrolment = new Enrolment({ name, email, course });
    await enrolment.save();
    res.json({ message: "Enrolment successful!", enrolment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all enrolments (simple admin list)
router.get("/", async (_req, res) => {
  try {
    const enrolments = await Enrolment.find().sort({ _id: -1 });
    res.json(enrolments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
