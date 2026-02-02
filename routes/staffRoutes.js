import express from "express";
import Staff from "../models/StaffModel.js";
import Customer from "../models/Customer.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Create staff
router.post("/add", async (req, res) => {
  try {
    const { name, phone, dateOfJoining, address, aadharNumber } = req.body;

    const existing = await Staff.findOne({ aadharNumber });
    if (existing) {
      return res.status(400).json({ message: "Aadhar already exists" });
    }

    const newStaff = new Staff({
      name,
      phone,
      dateOfJoining,
      address,
      aadharNumber
    });

    await newStaff.save();
    res.json({ message: "Staff added successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all staff
router.get("/", async (req, res) => {
  try {
    const staffList = await Staff.find().sort({ name: 1 });
    res.json(staffList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Staff login
router.post("/login", async (req, res) => {
  try {
    const { name, phone } = req.body;

    const staff = await Staff.findOne({ name, phone });
    if (!staff) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: staff._id },
      "staff_secret_key",
      { expiresIn: "2h" }
    );

    res.json({ message: "Login successful", staff, token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch assigned customers
router.get("/:staffId/customers", async (req, res) => {
  try {
    const { staffId } = req.params;

    const customers = await Customer.find({
      staffAssigned: staffId
    });

    res.json(customers);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
