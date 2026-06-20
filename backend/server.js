const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path"); // 1. Yahan PATH module add kiya

dotenv.config();

const app = express();

// ======================
// MIDDLEWARES
// ======================
app.use(cors({
  origin: "*"
}));

app.use(express.json());

// 2. PHOTO ACCESSIBLE BANANE KE LIYE YEH MIDDLEWARE ZAROORI HAI
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ======================
// TEST ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("🚀 Backend Running Successfully");
});

// ======================
// AUTH MIDDLEWARE
// ======================
const authMiddleware = require("./middleware/authMiddleware");

// ======================
// ROUTES
// ======================
app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/user"));
app.use("/api/business", require("./routes/business")); // 🔥 Asli khel is file ke andar hai
app.use("/api/inquiry", require("./routes/inquiry"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/complaint", require("./routes/complaint"));

// ======================
// PROTECTED ROUTE
// ======================
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Protected Route Success 🔐",
    user: req.user
  });
});

// ======================
// MONGODB CONNECTION
// ======================
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ Mongo Error:", err);
  });

// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});