const express = require("express");
const router = express.Router();

const {
  createOrder,
  verifyPayment,
  paymentFailed,
} = require("../controllers/paymentController");

// Create Razorpay order
router.post("/create-order", createOrder);

// Verify payment
router.post("/verify-payment", verifyPayment);

// Record failed payment
router.post("/payment-failed", paymentFailed);

module.exports = router;