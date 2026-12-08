/**
 * Express Server Entry Point
 * --------------------------
 * Initializes environment configuration, ensures MongoDB connectivity for both
 * local and Vercel serverless execution, configures middleware (CORS, JSON parsing),
 * mounts API routes, and starts the HTTP server when executed directly.
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

// Load environment variables from .env file (used in local development)
dotenv.config();

const app = express();

// Configure CORS to allow requests from local dev and the deployed Vercel frontend
const defaultOrigins = [
  'http://localhost:5173',
  'https://to-do-application-5lgw.vercel.app',
];

const envOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) =>
      origin.trim().replace(/\/$/, '')
    )
  : [];

const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));

app.use(
  cors({
    origin: (origin, callback) => {
      const normalizedOrigin = origin ? origin.replace(/\/$/, '') : '';
      // Allow requests with no origin (curl, server-to-server) or matching configured origins
      if (
        !normalizedOrigin ||
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(normalizedOrigin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Health-check endpoint for verifying server availability
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'To-Do Application API is running.',
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
  });
});

// Ensure MongoDB is connected before handling /api/tasks requests (critical for Vercel serverless)
app.use('/api/tasks', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Database connection failed. Please check MONGO_URI configuration.',
    });
  }
});

// Mount task CRUD routes
app.use('/api/tasks', taskRoutes);

// 404 fallback handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);

  // Handle Mongoose validation errors cleanly
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Start HTTP server only when running directly (skipped on Vercel serverless)
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
