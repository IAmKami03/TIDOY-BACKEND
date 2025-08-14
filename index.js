const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const propertyRoutes = require("./routes/propertyRoutes");

dotenv.config();

const index = express();
const port = process.env.PORT || 5000;

// Middleware
index.use(cors()); // Allow all origins for now
index.use(express.json());

// Routes
index.use("/properties", propertyRoutes);

const start = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    index.listen(port, () => {
      console.log(`Server is running on PORT ${port}`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
};

start();
