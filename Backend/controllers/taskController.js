/**
 * Task Controller
 * ---------------
 * Contains all CRUD and status-update request handlers for the /api/tasks routes.
 * Every handler validates input, interacts with the Task Mongoose model, and
 * forwards unexpected errors to the Express error-handling middleware.
 */

const mongoose = require('mongoose');
const Task = require('../models/Task');

/**
 * Helper to validate whether a route `:id` parameter is a valid MongoDB ObjectId.
 * Prevents Mongoose CastErrors and returns a clean 400 Bad Request response.
 */
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * @desc    Get all tasks
 * @route   GET /api/tasks
 * @access  Public
 */
const getTasks = async (req, res, next) => {
  try {
    // Retrieve all tasks ordered by newest first
    const tasks = await Task.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Add a new task
 * @route   POST /api/tasks
 * @access  Public
 */
const createTask = async (req, res, next) => {
  try {
    const { title, status } = req.body;

    // Validate that title is provided and non-empty after trimming whitespace
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required and cannot be empty.',
      });
    }

    // Build payload; allow optional valid status while defaulting to 'pending'
    const taskPayload = {
      title: title.trim(),
    };

    if (status !== undefined) {
      if (!['pending', 'completed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be either "pending" or "completed".',
        });
      }
      taskPayload.status = status;
    }

    const newTask = await Task.create(taskPayload);

    res.status(201).json({
      success: true,
      message: 'Task created successfully.',
      data: newTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a task's title (and optionally status)
 * @route   PUT /api/tasks/:id
 * @access  Public
 */
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format.',
      });
    }

    // Validate title for task update
    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Task title is required and cannot be empty.',
      });
    }

    const updates = { title: title.trim() };

    if (status !== undefined) {
      if (!['pending', 'completed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be either "pending" or "completed".',
        });
      }
      updates.status = status;
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updates, {
      new: true, // Return the updated document rather than the original
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully.',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a task by ID
 * @route   DELETE /api/tasks/:id
 * @access  Public
 */
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format.',
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
      data: deletedTask,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update task status ('pending' <-> 'completed')
 * @route   PATCH /api/tasks/:id/status
 * @access  Public
 */
const updateTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, completed } = req.body || {};

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format.',
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    // Support explicit status ('completed' | 'pending'), boolean `completed`, or toggle
    if (status !== undefined) {
      if (!['pending', 'completed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Status must be either "pending" or "completed".',
        });
      }
      task.status = status;
    } else if (typeof completed === 'boolean') {
      task.status = completed ? 'completed' : 'pending';
    } else {
      // Toggle current status when no explicit value is provided
      task.status = task.status === 'completed' ? 'pending' : 'completed';
    }

    const updatedTask = await task.save();

    res.status(200).json({
      success: true,
      message: 'Task status updated successfully.',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
};

