
const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    postingDetails: { type: mongoose.Schema.Types.Mixed, default: {} },
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    propertyType: {
      type: String,
      required: true,
      trim: true,
    },

    adType: {
      type: String,
      enum: ["Buy", "Rent", "Commercial"],
      required: true,
    },

    commercialAdType: {
      type: String,
      enum: ["Rent", "Sale", ""],
      default: "",
    },

    rentType: {
      type: String,
      enum: ["Full House", "PG / Hostel", "Flatmates", ""],
      default: "",
    },

    tenantType: {
      type: String,
      default: "",
    },

    roomType: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    locality: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    bhkType: {
      type: String,
      default: "",
    },

    propertyStatus: {
      type: String,
      default: "",
    },

    area: {
      type: Number,
      default: 0,
    },

    builtUpArea: {
      type: Number,
      default: 0,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    deposit: {
      type: Number,
      default: 0,
    },

    securityDeposit: {
      type: Number,
      default: 0,
    },

    parking: {
      type: String,
      default: "",
    },

    availableFrom: {
      type: Date,
      default: null,
    },

    availability: {
      type: String,
      default: "",
    },

    ownerAvailabilityMessage: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    images: {
      type: [String],
      default: [],
    },

    ownerName: {
      type: String,
      default: "",
    },

    ownerPhone: {
      type: String,
      default: "",
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    builderName: {
      type: String,
      default: "",
    },

    isBuilderProject: {
      type: Boolean,
      default: false,
    },

    furnishing: {
      type: String,
      default: "",
    },

    bathrooms: {
      type: Number,
      default: 0,
    },

    available: {
      type: Boolean,
      default: true,
    },

    listingStatus: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", propertySchema);
