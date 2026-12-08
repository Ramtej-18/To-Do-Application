/**
 * Task Routes
 * -----------
 * Maps the RESTful endpoints under `/api/tasks` to their controller functions.
 *
 * Expected Endpoints:
 *   GET    /api/tasks            -> Get all tasks
 *   POST   /api/tasks            -> Add a new task
 *   PUT    /api/tasks/:id        -> Update a task
 *   DELETE /api/tasks/:id        -> Delete a task
 *   PATCH  /api/tasks/:id/status -> Update task status
 */

const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} = require('../controllers/taskController');

const router = express.Router();

// Collection routes: /api/tasks
router.route('/').get(getTasks).post(createTask);

// Individual task routes: /api/tasks/:id
router.route('/:id').put(updateTask).delete(deleteTask);

// Status update route: /api/tasks/:id/status
router.patch('/:id/status', updateTaskStatus);

module.exports = router;

