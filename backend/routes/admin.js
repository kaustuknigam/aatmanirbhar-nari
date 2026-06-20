const express = require("express");
const router = express.Router();

const Business = require("../models/Business");
const Inquiry = require("../models/Inquiry");
const adminMiddleware = require("../middleware/adminMiddleware");


// GET ALL BUSINESSES (ADMIN)
router.get("/businesses", adminMiddleware, async (req, res) => {
  try {
    const data = await Business.find()
      .populate("ownerId", "name email");
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// APPROVE BUSINESS
router.put("/approve/:id", adminMiddleware, async (req, res) => {
  try {
    await Business.findByIdAndUpdate(
      req.params.id,
      { isApproved: true }
    );
    res.json({ message: "Business approved" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// REJECT BUSINESS
router.delete("/reject/:id", adminMiddleware, async (req, res) => {
  try {
    await Business.findByIdAndDelete(req.params.id);
    res.json({ message: "Business rejected" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// GET ALL INQUIRIES
router.get("/inquiries", adminMiddleware, async (req, res) => {
  try {
    const data = await Inquiry.find()
      .populate("businessId", "businessName")
      .populate("customerId", "name email");
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;