
const express = require("express");

const {
  getProperties,
  getMyProperties,
  createProperty,
  updateProperty,
} = require("../controllers/propertyController");

const authenticateUser = require("../middleware/authMiddleware");

const router = express.Router();

// Public property search.
router.get("/", getProperties);

// Authenticated user's properties.
router.get("/mine", authenticateUser, getMyProperties);

// Create a new property.
router.post("/", authenticateUser, createProperty);

// Edit an existing property.
router.put("/:id", authenticateUser, updateProperty);

module.exports = router;
