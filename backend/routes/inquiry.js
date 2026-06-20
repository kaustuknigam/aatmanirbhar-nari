const express = require("express");
const router = express.Router();

const Inquiry = require("../models/Inquiry");
const Business = require("../models/Business");
const authMiddleware = require("../middleware/authMiddleware");


// ======================
// SEND INQUIRY (Customer)
// ======================
// SEND INQUIRY (Customer)
router.post("/send", authMiddleware, async (req, res) => {
  try {

    const inquiry = new Inquiry({
      businessId: req.body.businessId,
      customerId: req.user.id,
      customerName: req.body.customerName,
      customerPhone: req.body.customerPhone,
      preferredContactTime: req.body.preferredContactTime,
      message: req.body.message
    });

    await inquiry.save();

    res.json({ message: "Inquiry sent successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ======================
// GET MY INQUIRIES (Business Owner ke liye)
// ======================
router.get("/my-inbox", authMiddleware, async (req, res) => {
  try {

    const myBusinesses = await Business.find({
      ownerId: req.user.id
    });

    const businessIds = myBusinesses.map(b => b._id);

    const inquiries = await Inquiry.find({
      businessId: { $in: businessIds }
    })
    .populate("businessId", "businessName")
    .populate("customerId", "name email");

    res.json(inquiries);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ======================
// GET ALL MY INQUIRIES (Old route - kept for compatibility)
// ======================
router.get("/my", authMiddleware, async (req, res) => {
  try {

    const inquiries = await Inquiry.find()
      .populate("businessId", "businessName")
      .populate("customerId", "name email");

    res.json(inquiries);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ======================
// UPDATE INQUIRY STATUS (Business owner)
// ======================
router.put("/status/:id", authMiddleware, async (req, res) => {
  try {

    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: status },
      { new: true }
    );

    if (!inquiry) {
      return res.status(404).json({ message: "Inquiry not found" });
    }

    res.json({
      message: "Status updated successfully",
      inquiry
    });

  } catch (err) {
    console.log("UPDATE STATUS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;