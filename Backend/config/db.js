/**
 * Database Configuration Module
 * ---------------------------
 * Establishes and caches the MongoDB connection using Mongoose.
 * Caching the connection on `global` ensures both local Node servers and
 * Vercel Serverless Functions reuse existing connections across invocations.
 */

const mongoose = require('mongoose');

// Reuse cached connection across serverless warm invocations
let cached = global._mongooseCache;
if (!cached) {
  cached = global._mongooseCache = { conn: null, promise: null };
}

/**
 * Connects the Express application to MongoDB.
 * Reads the connection string from the MONGO_URI environment variable.
 * Throws an error if the connection fails so callers can handle it appropriately.
 */
const connectDB = async () => {
  // Return immediately if an active connection already exists
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/todo_app';

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false,
      })
      .then((mongooseInstance) => {
        console.log(`MongoDB Connected: ${mongooseInstance.connection.host}`);
        return mongooseInstance;
      })
      .catch((error) => {
        // Reset promise so subsequent requests can retry connecting
        cached.promise = null;
        throw error;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

module.exports = connectDB;
