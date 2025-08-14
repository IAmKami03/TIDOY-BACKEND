// routes/propertyRoutes.js
const express = require("express");
const {
  getAllProperties,
  getPropertyById,
  getPropertiesByType,
  getPropertiesByLocation,
} = require("../controllers/propertyController"); // Adjust path if needed

const router = express.Router();

// Get properties by property type (must come first to avoid conflict with ID route)
router.get("/type/:type", getPropertiesByType);

// Get all properties
router.get("/", getAllProperties);

// Get propertys by location (area or coordinates)
router.get("/location", getPropertiesByLocation);

// Get property by ID
router.get("/:id", getPropertyById);

module.exports = router;
