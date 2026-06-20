const express = require("express");
const router = express.Router();

const Complaint = require("../models/Complaint");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// FILE A COMPLAINT (Customer - koi bhi logged in user)
router.post("/file", authMiddleware, async (req, res) => {
  try {

    const { businessId, reason, description } = req.body;

    const complaint = new Complaint({
      reportedBy: req.user.id,
      businessId,
      reason,
      description
    });

    await complaint.save();

    res.json({ message: "Complaint filed successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET ALL COMPLAINTS (Admin only)
router.get("/all", adminMiddleware, async (req, res) => {
  try {

    const complaints = await Complaint.find()
      .populate("businessId", "businessName")
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(complaints);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// UPDATE COMPLAINT STATUS (Admin only)
router.put("/status/:id", adminMiddleware, async (req, res) => {
  try {

    const { status } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json({
      message: "Complaint status updated",
      complaint
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;