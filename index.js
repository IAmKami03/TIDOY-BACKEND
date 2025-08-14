const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const propertyRoutes = require("./routes/propertyRoutes");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Routes
app.use("/properties", propertyRoutes);

const start = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    app.listen(port, () => {
      console.log(`Server is running on PORT ${port}`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
  }
};

start();
