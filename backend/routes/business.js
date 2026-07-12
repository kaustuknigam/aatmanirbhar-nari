const express = require("express");
const router = express.Router();

const Business = require("../models/Business");
const authMiddleware = require("../middleware/authMiddleware");

// ✅ NEW
const upload = require("../middleware/upload");

// ==========================================
// 🏢 USER & OWNER ROUTES
// ==========================================

// 1. CREATE BUSINESS WITH IMAGE UPLOAD
router.post(
  "/create",
  authMiddleware,
  upload.single("businessImage"), // 🔥 FIX: Frontend ke naam 'businessImage' se match kar diya
  async (req, res) => {
    try {

      const business = new Business({
        ownerId: req.user.id,

        businessName: req.body.businessName,
        category: req.body.category,
        description: req.body.description,
        location: req.body.location,
        priceRange: req.body.priceRange,
        availability: req.body.availability,
        experienceLevel: req.body.experienceLevel,

        // ✅ IMAGE SAVE (Aapke schema me field ka naam 'image' hai toh yahan sahi hai)
        image: req.file
          ? req.file.filename
          : ""
      });

      await business.save();

      res.status(201).json({
        message: "Business created successfully",
        business
      });

    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  }
);

// 2. GET ALL BUSINESSES
router.get("/", async (req, res) => {
  try {

    const data = await Business.find();

    res.json(data);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});
// 3. GET MY BUSINESS
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const data = await Business.find({
      ownerId: req.user.id
    });

    res.json(data); // ✅ YE LINE ADD KI

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});


// 4. DELETE BUSINESS
router.delete("/:id", authMiddleware, async (req, res) => {
  try {

    await Business.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Business deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});


// ==========================================
// 🛡️ ADMIN PANEL ROUTES
// ==========================================

// 5. GET ALL BUSINESSES WITH OWNER
router.get(
  "/admin/businesses",
  authMiddleware,
  async (req, res) => {
    try {

      const data =
        await Business.find()
        .populate("ownerId", "name");

      res.json(data);

    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  }
);

// 6. APPROVE BUSINESS
router.put(
  "/admin/approve/:id",
  authMiddleware,
  async (req, res) => {
    try {

      const updatedBusiness =
        await Business.findByIdAndUpdate(
          req.params.id,
          {
            isApproved: true
          },
          {
            new: true
          }
        );

      if (!updatedBusiness) {
        return res.status(404).json({
          message:
            "Business nahi mila bhai!"
        });
      }

      res.json({
        message:
          "Business successfully approve ho gaya! ✅",
        business: updatedBusiness
      });

    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  }
);

// 7. REJECT BUSINESS
router.delete(
  "/admin/reject/:id",
  authMiddleware,
  async (req, res) => {
    try {

      const deletedBusiness =
        await Business.findByIdAndDelete(
          req.params.id
        );

      if (!deletedBusiness) {
        return res.status(404).json({
          message:
            "Business nahi mila bhai!"
        });
      }

      res.json({
        message:
          "Business successfully reject/remove ho gaya! ❌"
      });

    } catch (err) {
      res.status(500).json({
        message: err.message
      });
    }
  }
);

module.exports = router;