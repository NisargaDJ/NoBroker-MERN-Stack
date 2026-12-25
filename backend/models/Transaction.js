const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    planName: {
      type: String,
      required: true,
      enum: ["Freedom", "Relax", "MoneyBack", "Super Relax"],
    },

    baseAmountPaise: {
      type: Number,
      required: true,
    },

    gstAmountPaise: {
      type: Number,
      required: true,
    },

    totalAmountPaise: {
      type: Number,
      required: true,
    },

    currency: {
      type: String,
      default: "INR",
    },

    razorpayOrderId: {
      type: String,
      required: true,
      unique: true,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Success", "Failed"],
      default: "Pending",
    },

    paymentMethod: {
      type: String,
      default: "",
    },

    failureReason: {
      type: String,
      default: "",
    },

    verifiedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Payment IDs must be unique only when an actual payment ID exists.
transactionSchema.index(
  { razorpayPaymentId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      razorpayPaymentId: { $type: "string" },
    },
  }
);

module.exports = mongoose.model("Transaction", transactionSchema);