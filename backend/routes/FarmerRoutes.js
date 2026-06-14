import express from "express";
import Farmer from "../models/Farmer.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

// POST /api/farmer/signup
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await Farmer.findOne({ email });
    if (existing) return res.json({ success: false, message: "Email already registered" });

    const newFarmer = new Farmer({ name, email, password });
    await newFarmer.save();
    res.json({ success: true, message: "Registration successful" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Signup failed", error });
  }
});

// POST /api/farmer/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const farmer = await Farmer.findOne({ email });
    if (!farmer) return res.json({ success: false, message: "Farmer not found" });

    const match = await bcrypt.compare(password, farmer.password);
    if (!match) return res.json({ success: false, message: "Invalid password" });

    const token = jwt.sign({ id: farmer._id }, "your_secret_key", { expiresIn: "1d" });

    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ success: false, message: "Login failed", error });
  }
});

export default router;
