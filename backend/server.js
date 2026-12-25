const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const searchFilterRoutes = require("./routes/searchFilterRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json({ limit: "10mb" }));

// Backend health check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NoBroker backend is running!",
  });
});

// Authentication APIs
app.use("/api/auth", authRoutes);

// Search filter API
app.use("/api/search-filters", searchFilterRoutes);

// Property listings API
app.use("/api/properties", propertyRoutes);
app.use("/api/media", require("./routes/mediaRoutes"));

// Razorpay payment APIs
app.use("/api/payments", paymentRoutes);
app.use("/api/ai", aiRoutes);

// Start server after connecting to MongoDB
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await mongoose.connect(
      process.env.MONGODB_DEV_URI,
      {
        user: process.env.MONGODB_DEV_USER,
        pass: process.env.MONGODB_PASSWORD,
        authSource: "admin",
        serverSelectionTimeoutMS: 15000
      }
    );

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`NoBroker backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

startServer();