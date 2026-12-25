
const mongoose = require("mongoose");

const searchHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tab: {
      type: String,
      enum: ["buy", "rent", "commercial"],
      required: true,
      lowercase: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    localities: {
      type: [
        {
          type: String,
          trim: true,
        },
      ],
      default: [],
      validate: {
        validator: (localities) => localities.length <= 3,
        message: "You can select up to three localities.",
      },
    },

    // Shared property category
    propertyType: {
      type: String,
      default: "Full House",
      trim: true,
    },

    // Existing Buy and Rent Full House fields
    bhkTypes: {
      type: [String],
      default: [],
    },

    propertyStatus: {
      type: String,
      default: "",
      trim: true,
    },

    newBuilderProjects: {
      type: Boolean,
      default: false,
    },

    // Existing Rent fields
    roomType: {
      type: String,
      default: "",
      trim: true,
    },

    tenantType: {
      type: String,
      default: "",
      trim: true,
    },

    // Rent filters
    rentRange: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: null },
    },

    availability: {
      type: String,
      default: "",
      trim: true,
    },

    preferredTenants: {
      type: [String],
      default: [],
    },

    furnishing: {
      type: [String],
      default: [],
    },

    rentalPropertyTypes: {
      type: [String],
      default: [],
    },

    parking: {
      type: [String],
      default: [],
    },

    bathroom: {
      type: String,
      default: "",
      trim: true,
    },

    floors: {
      type: [String],
      default: [],
    },

    propertyAge: {
      type: [String],
      default: [],
    },

    builtUpArea: {
      min: { type: Number, default: null },
      max: { type: Number, default: null },
    },

    foodIncluded: {
      type: [String],
      default: [],
    },

    showOnly: {
      type: [String],
      default: [],
    },

    visitWithinTwoDays: {
      type: Boolean,
      default: false,
    },

    leaseOnly: {
      type: Boolean,
      default: false,
    },

    removeSeenProperties: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("SearchHistory", searchHistorySchema);
