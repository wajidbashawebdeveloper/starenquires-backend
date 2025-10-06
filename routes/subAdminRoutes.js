import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import SubAdmin from "../models/SubAdmin.js";

const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, phone, email, password } = req.body;
    const existing = await SubAdmin.findOne({ email });
    if (existing) return res.status(400).json({ message: "Sub Admin already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const newSubAdmin = new SubAdmin({ name, phone, email, password: hashed });
    await newSubAdmin.save();
    res.json({ message: "Sub Admin registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const subAdmin = await SubAdmin.findOne({ email });
    if (!subAdmin) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, subAdmin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: subAdmin._id }, "subadmin_secret_key", { expiresIn: "2h" });
    res.json({ message: "Login successful", token, subAdmin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all SubAdmins (for Admin view)
router.get("/", async (req, res) => {
  try {
    const subAdmins = await SubAdmin.find({}, { password: 0 });
    res.json(subAdmins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
