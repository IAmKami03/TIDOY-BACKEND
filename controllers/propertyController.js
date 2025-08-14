// controllers/propertyController.js
const Property = require("../models/Property");

// Get all properties
const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get property by ID
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property)
      return res.status(404).json({ message: "Property not found" });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get properties by property type
const getPropertiesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const properties = await Property.find({
      propertyType: { $regex: new RegExp(`^${type}$`, "i") },
    });

    if (!properties.length) {
      return res
        .status(404)
        .json({ message: "No properties found for this type" });
    }

    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get properties by location (area or coordinates)
const getPropertiesByLocation = async (req, res) => {
  try {
    const { lng, lat, maxDistance, area } = req.query;

    // Search by area if provided
    if (area) {
      const properties = await Property.find({
        area: { $regex: new RegExp(`^${area}$`, "i") }
      });

      if (!properties.length) {
        return res.status(404).json({ message: "No properties found in this area" });
      }

      return res.json(properties);
    }

    // Otherwise search by coordinates
    if (!lng || !lat) {
      return res.status(400).json({ message: "Either area or longitude and latitude are required" });
    }

    const distance = maxDistance ? parseInt(maxDistance) : 5000; // default 5km

    const properties = await Property.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: distance
        }
      }
    });

    if (!properties.length) {
      return res.status(404).json({ message: "No properties found near this location" });
    }

    res.json(properties);
  } catch (err) {
    console.error("Error finding properties by location:", err);
    res.status(500).json({ message: "Server Error" });
  }
};


module.exports = {
  getAllProperties,
  getPropertyById,
  getPropertiesByType,
  getPropertiesByLocation,
};
