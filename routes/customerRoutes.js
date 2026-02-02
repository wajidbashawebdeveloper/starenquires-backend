import express from "express";
import Customer from "../models/Customer.js";
const router = express.Router();

// Add customer
router.post("/add", async (req, res) => {
  try {
    const data = req.body;

    // ✅ If staff is null or empty string, remove it
    if (!data.staffAssigned) {
      delete data.staffAssigned;
    }

    const newCustomer = new Customer(data);
    await newCustomer.save();

    res.json({ message: "Customer added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating customer" });
  }
});


router.get("/allcustomer", async (req, res) => {
  try {
    const staffList = await Customer.find().populate('staffAssigned', 'name')
    .populate('subAdminAssigned', 'name');
    res.json(staffList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// Get customers based on role
router.get("/view/:role/:id", async (req, res) => {
  const { role, id } = req.params;
  let customers = [];
  if (role === "admin") customers = await Customer.find().populate("subAdminAssigned staffAssigned");
  if (role === "subadmin") customers = await Customer.find({ subAdminAssigned: id }).populate("staffAssigned");
  if (role === "staff") customers = await Customer.find({ staffAssigned: id });
  res.json(customers);
});

// Assign staff (by subadmin)
router.put("/assign-staff/:id", async (req, res) => {
  try {
    const { staffAssigned } = req.body;
    await Customer.findByIdAndUpdate(req.params.id, { staffAssigned });
    res.json({ message: "Staff assigned successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.get("/view/subadmin/:subAdminId", async (req, res) => {
  try {
    const customers = await Customer.find({ subAdminAssigned: req.params.subAdminId })
      .populate("staffAssigned", "name"); // ✅ populate staff name
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Assign staff to customer
router.put("/assign-staff/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;
    const { staffAssigned } = req.body;

    const updated = await Customer.findByIdAndUpdate(
      customerId,
      { staffAssigned },
      { new: true }
    ).populate("staffAssigned", "name");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/edit/:id", async (req, res) => {
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Customer updated successfully", customer: updatedCustomer });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete customer by ID
router.delete("/delete/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/update/:customerId", async (req, res) => {
  try {
    const { customerId } = req.params;

    const {
      pax,
      referralPerson,
      status,
      travelMonth,
      batch,
      followUp
    } = req.body;

    // ✅ validation
    if (status === "interested" && !followUp) {
      return res.status(400).json({
        message: "Follow-up is required when status is interested"
      });
    }

    // ✅ build update object safely
    const updateData = {};
    if (pax !== undefined) updateData.pax = pax;
    if (referralPerson !== undefined) updateData.referralPerson = referralPerson;
    if (status !== undefined) updateData.status = status;
    if (travelMonth !== undefined) updateData.travelMonth = travelMonth;
    if (batch !== undefined) updateData.batch = batch;
    if (followUp !== undefined) updateData.followUp = followUp;

    const updatedCustomer = await Customer.findByIdAndUpdate(
      customerId,
      { $set: updateData },
      { new: true }
    );

    if (!updatedCustomer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.status(200).json({
      message: "Customer updated successfully",
      customer: updatedCustomer
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
