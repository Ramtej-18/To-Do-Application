/**
 * Task API Service
 * ----------------
 * Centralizes all HTTP requests between the React frontend and the Express REST API.
 * Uses VITE_API_URL when defined, falling back to the deployed Vercel backend API URL.
 */

const DEFAULT_API_URL = 'https://to-do-application-three-wheat.vercel.app/api';
const API_BASE_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, '');

/**
 * Helper to parse JSON responses and throw meaningful errors for non-2xx responses.
 */
const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMessage =
      payload.message || `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  // Return payload.data when wrapped in { success, data }, otherwise raw payload
  return payload.data !== undefined ? payload.data : payload;
};

/**
 * Fetch all tasks from the backend.
 * GET /api/tasks
 */
export const fetchTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/tasks`);
  return handleResponse(response);
};

/**
 * Create a new task.
 * POST /api/tasks
 */
export const createTask = async (title) => {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return handleResponse(response);
};

/**
 * Update an existing task's title.
 * PUT /api/tasks/:id
 */
export const updateTaskTitle = async (id, title) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return handleResponse(response);
};

/**
 * Update a task's status ('pending' or 'completed').
 * PATCH /api/tasks/:id/status
 */
export const updateTaskStatus = async (id, status) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  return handleResponse(response);
};

/**
 * Delete a task permanently.
 * DELETE /api/tasks/:id
 */
export const deleteTask = async (id) => {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};

