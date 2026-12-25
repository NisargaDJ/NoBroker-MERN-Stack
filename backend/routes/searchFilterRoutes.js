
const express = require("express");

const {
  searchProperties
} = require("../controllers/searchFilterController");

const router = express.Router();

// Allow both logged-in and logged-out users to search.
router.post("/search", searchProperties);

module.exports = router;
