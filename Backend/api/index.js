/**
 * Vercel Serverless Function Entry Point
 * --------------------------------------
 * Exports the configured Express application so Vercel routes all backend
 * API requests through this serverless handler without calling app.listen().
 */

const app = require('../server');

module.exports = app;

