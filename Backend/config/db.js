/**
 * Database Configuration Module
 * ---------------------------
 * Establishes and manages the MongoDB connection using Mongoose.
 */

const mongoose = require('mongoose');

/**
 * Connects the Express application to MongoDB.
 * Reads the connection string from the MONGO_URI environment variable.
 * Exits the process with failure code (1) if the initial connection fails.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

