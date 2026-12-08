/**
 * Task Model
 * ----------
 * Defines the Mongoose schema for a To-Do task item stored in MongoDB.
 */

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    // Short descriptive title of the task (e.g., "Design Homepage")
    title: {
      type: String,
      required: [true, 'Task title is required'],
      trim: true,
      minlength: [1, 'Task title cannot be empty'],
      maxlength: [200, 'Task title cannot exceed 200 characters'],
    },
    // Current completion state of the task: either 'pending' or 'completed'
    status: {
      type: String,
      enum: {
        values: ['pending', 'completed'],
        message: 'Status must be either "pending" or "completed"',
      },
      default: 'pending',
    },
  },
  {
    // Automatically adds `createdAt` and `updatedAt` fields to every document
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);

