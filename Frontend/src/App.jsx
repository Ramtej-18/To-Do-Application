/**
 * Root Application Component (App)
 * --------------------------------
 * Coordinates state and REST API calls for the To-Do List application:
 * - Loads existing tasks on initial render
 * - Creates new tasks
 * - Updates task titles
 * - Toggles task completion status
 * - Deletes tasks
 * - Displays clean error feedback if an API request fails
 */

import { useEffect, useState } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTaskStatus,
  updateTaskTitle,
} from './services/taskApi';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Load all tasks from the backend when the app mounts
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        setError('');
        const data = await fetchTasks();
        setTasks(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Failed to load tasks. Please check your backend connection.');
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  /**
   * Adds a new task via POST /api/tasks and prepends it to the task list.
   * Returns true on success so TaskForm can clear its input.
   */
  const handleAddTask = async (title) => {
    try {
      setIsSubmitting(true);
      setError('');
      const newTask = await createTask(title);
      setTasks((prev) => [newTask, ...prev]);
      return true;
    } catch (err) {
      setError(err.message || 'Unable to add task.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Updates a task's title via PUT /api/tasks/:id.
   * Returns true on success so TaskRow can exit edit mode.
   */
  const handleUpdateTitle = async (id, title) => {
    try {
      setError('');
      const updatedTask = await updateTaskTitle(id, title);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? updatedTask : task))
      );
      return true;
    } catch (err) {
      setError(err.message || 'Unable to update task.');
      return false;
    }
  };

  /**
   * Updates a task's status ('pending' or 'completed') via PATCH /api/tasks/:id/status.
   */
  const handleToggleStatus = async (id, status) => {
    try {
      setError('');
      const updatedTask = await updateTaskStatus(id, status);
      setTasks((prev) =>
        prev.map((task) => (task._id === id ? updatedTask : task))
      );
    } catch (err) {
      setError(err.message || 'Unable to update task status.');
    }
  };

  /**
   * Deletes a task via DELETE /api/tasks/:id and removes it from local state.
   */
  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (err) {
      setError(err.message || 'Unable to delete task.');
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === 'completed'
  ).length;

  return (
    <main className="page-container">
      <div className="todo-card">
        {/* Top Header band with title and task summary badges */}
        <Header totalTasks={tasks.length} completedTasks={completedTasks} />

        <div className="card-body">
          {/* Error banner shown only when an API call fails */}
          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="error-dismiss-btn"
                onClick={() => setError('')}
                aria-label="Dismiss error"
              >
                ×
              </button>
            </div>
          )}

          {/* Task Creation Box */}
          <TaskForm onAddTask={handleAddTask} isSubmitting={isSubmitting} />

          {/* Responsive Task Table */}
          <TaskTable
            tasks={tasks}
            isLoading={isLoading}
            onToggleStatus={handleToggleStatus}
            onUpdateTitle={handleUpdateTitle}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </div>
    </main>
  );
}

export default App;

