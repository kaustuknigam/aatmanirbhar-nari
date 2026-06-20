const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({

  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Business",
    required: true
  },

  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  customerName: {
    type: String
  },

  customerPhone: {
    type: String
  },

  preferredContactTime: {
    type: String
  },

  message: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "replied", "closed"],
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Inquiry", inquirySchema);