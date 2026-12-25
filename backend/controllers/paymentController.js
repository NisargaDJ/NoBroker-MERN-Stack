const Razorpay = require("razorpay");
const crypto = require("crypto");
const Transaction = require("../models/Transaction");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Subscription plan prices in INR
const PLANS = {
  Freedom: 2499,
  Relax: 3999,
  MoneyBack: 5999,
  "Super Relax": 7999,
};

// Create Razorpay order
exports.createOrder = async (req, res) => {
  try {
    const { planName, userName, email, phone } = req.body;

    if (!PLANS[planName]) {
      return res.status(400).json({
        success: false,
        message: "Invalid subscription plan",
      });
    }

    if (!userName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required",
      });
    }

    const baseAmountPaise = PLANS[planName] * 100;
    const gstAmountPaise = Math.round(baseAmountPaise * 0.18);
    const totalAmountPaise = baseAmountPaise + gstAmountPaise;

    // Create order using Razorpay
    const order = await razorpay.orders.create({
      amount: totalAmountPaise,
      currency: "INR",
      receipt: `sub_${Date.now()}`,
      notes: {
        planName,
        userName,
        email,
        phone,
      },
    });

    // Save pending transaction in MongoDB
    const transaction = await Transaction.create({
      userName,
      email,
      phone,
      planName,
      baseAmountPaise,
      gstAmountPaise,
      totalAmountPaise,
      currency: "INR",
      razorpayOrderId: order.id,
      paymentStatus: "Pending",
    });

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
      transactionId: transaction._id,
      keyId: process.env.RAZORPAY_KEY_ID,
      planName,
      baseAmount: baseAmountPaise / 100,
      gstAmount: gstAmountPaise / 100,
      totalAmount: totalAmountPaise / 100,
    });
  } catch (error) {
    console.error("Create Razorpay order error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create payment order",
    });
  }
};

// Verify successful Razorpay payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification details are missing",
      });
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const signatureBuffer = Buffer.from(generatedSignature, "hex");
    const receivedBuffer = Buffer.from(razorpay_signature, "hex");

    if (
      signatureBuffer.length !== receivedBuffer.length ||
      !crypto.timingSafeEqual(signatureBuffer, receivedBuffer)
    ) {
      await Transaction.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        {
          paymentStatus: "Failed",
          failureReason: "Payment signature verification failed",
        }
      );

      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    const transaction = await Transaction.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    // Prevent duplicate payment verification
    if (transaction.paymentStatus === "Success") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified",
        transaction,
      });
    }

    // Fetch payment details from Razorpay
    const payment = await razorpay.payments.fetch(razorpay_payment_id);

    // Ensure payment belongs to this order and amount is correct
    if (
      payment.order_id !== razorpay_order_id ||
      payment.amount !== transaction.totalAmountPaise ||
      payment.currency !== transaction.currency ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details do not match the order",
      });
    }

    transaction.razorpayPaymentId = razorpay_payment_id;
    transaction.paymentStatus = "Success";
    transaction.paymentMethod = payment.method || "";
    transaction.failureReason = "";
    transaction.verifiedAt = new Date();

    await transaction.save();

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      transaction,
    });
  } catch (error) {
    console.error("Payment verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify payment",
    });
  }
};

// Record payment failure
exports.paymentFailed = async (req, res) => {
  try {
    const { razorpay_order_id, reason } = req.body;

    if (!razorpay_order_id) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

    const transaction = await Transaction.findOneAndUpdate(
      {
        razorpayOrderId: razorpay_order_id,
        paymentStatus: "Pending",
      },
      {
        paymentStatus: "Failed",
        failureReason: reason || "Payment was unsuccessful",
      },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Payment failure recorded",
      transaction,
    });
  } catch (error) {
    console.error("Payment failure recording error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to record payment failure",
    });
  }
};