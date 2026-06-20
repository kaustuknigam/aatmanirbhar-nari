const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({

  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Business",
    required: true
  },

  reason: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  status: {
    type: String,
    enum: ["pending", "reviewed", "resolved"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Complaint", complaintSchema);