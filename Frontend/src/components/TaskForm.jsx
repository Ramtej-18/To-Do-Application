/**
 * TaskForm Component
 * ------------------
 * Provides the "Task Title" input field and "+ Add" button for creating new tasks.
 * Prevents submitting empty/whitespace-only tasks and disables controls while saving.
 */

import { useState } from 'react';
import { Plus } from 'lucide-react';

function TaskForm({ onAddTask, isSubmitting }) {
  const [title, setTitle] = useState('');

  /**
   * Handles form submission, validates input, and clears the field on success.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || isSubmitting) return;

    const added = await onAddTask(trimmedTitle);
    if (added) {
      setTitle('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title-input" className="task-form-label">
        Task Title
      </label>

      <div className="task-form-row">
        <input
          id="task-title-input"
          type="text"
          className="task-input"
          placeholder="Enter your task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
          disabled={isSubmitting}
          autoComplete="off"
        />

        <button
          type="submit"
          className="add-button"
          disabled={isSubmitting || title.trim().length === 0}
        >
          <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
          <span>{isSubmitting ? 'Adding...' : 'Add'}</span>
        </button>
      </div>
    </form>
  );
}

export default TaskForm;

