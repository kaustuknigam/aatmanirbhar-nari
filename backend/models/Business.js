const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  businessName: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  location: {
    type: String
  },

  priceRange: {
    type: String
  },

  availability: {
    type: String
  },

  // ✅ IMAGE UPLOAD
  image: {
    type: String,
    default: ""
  },

  // ✅ EXPERIENCE LEVEL
  experienceLevel: {
    type: String,
    enum: ["Beginner", "Intermediate", "Expert"],
    default: "Beginner"
  },

  // ✅ APPROVE STATUS
  isApproved: {
    type: Boolean,
    default: false
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Business", businessSchema);