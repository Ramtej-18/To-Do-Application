/**
 * TaskRow Component
 * -----------------
 * Renders a single row in the Task List table containing:
 * - Done checkbox (toggles 'completed' / 'pending')
 * - Task title (or inline text input when editing)
 * - Status badge ("Completed" or "Pending")
 * - Action buttons (Edit / Delete, or Save / Cancel during inline edit)
 */

import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';

function TaskRow({ task, onToggleStatus, onUpdateTitle, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [isBusy, setIsBusy] = useState(false);

  const isCompleted = task.status === 'completed';

  /**
   * Enters inline editing mode and resets the draft to the current task title.
   */
  const startEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(true);
  };

  /**
   * Cancels inline editing without saving changes.
   */
  const cancelEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(false);
  };

  /**
   * Saves the edited task title if non-empty and different from the original.
   */
  const saveEdit = async () => {
    const trimmed = draftTitle.trim();
    if (!trimmed) return;

    // Skip API request if the title did not change
    if (trimmed === task.title) {
      setIsEditing(false);
      return;
    }

    setIsBusy(true);
    const updated = await onUpdateTitle(task._id, trimmed);
    setIsBusy(false);

    if (updated) {
      setIsEditing(false);
    }
  };

  /**
   * Supports keyboard shortcuts inside the inline edit input:
   * - Enter: save changes
   * - Escape: cancel editing
   */
  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEditing();
    }
  };

  /**
   * Toggles task completion state via the checkbox.
   */
  const handleCheckboxChange = async () => {
    if (isBusy) return;
    setIsBusy(true);
    const nextStatus = isCompleted ? 'pending' : 'completed';
    await onToggleStatus(task._id, nextStatus);
    setIsBusy(false);
  };

  /**
   * Deletes the task after marking row busy to avoid duplicate requests.
   */
  const handleDelete = async () => {
    if (isBusy) return;
    setIsBusy(true);
    await onDeleteTask(task._id);
    setIsBusy(false);
  };

  return (
    <tr className="task-row">
      {/* Done Checkbox Column */}
      <td className="cell-done">
        <button
          type="button"
          role="checkbox"
          aria-checked={isCompleted}
          aria-label={`Mark "${task.title}" as ${isCompleted ? 'pending' : 'completed'}`}
          className={`task-checkbox ${isCompleted ? 'checked' : ''}`}
          onClick={handleCheckboxChange}
          disabled={isBusy}
        >
          {isCompleted && <Check size={14} strokeWidth={3} aria-hidden="true" />}
        </button>
      </td>

      {/* Task Title Column (supports inline edit mode) */}
      <td className="cell-task">
        {isEditing ? (
          <input
            type="text"
            className="edit-task-input"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onKeyDown={handleEditKeyDown}
            maxLength={200}
            disabled={isBusy}
            autoFocus
            aria-label="Edit task title"
          />
        ) : (
          <span className={`task-title-text ${isCompleted ? 'completed' : ''}`}>
            {task.title}
          </span>
        )}
      </td>

      {/* Status Badge Column */}
      <td className="cell-status">
        {isCompleted ? (
          <span className="status-badge status-completed">
            <CheckCircle2 size={14} strokeWidth={2.3} aria-hidden="true" />
            <span>Completed</span>
          </span>
        ) : (
          <span className="status-badge status-pending">
            <Clock size={14} strokeWidth={2.3} aria-hidden="true" />
            <span>Pending</span>
          </span>
        )}
      </td>

      {/* Action Buttons Column */}
      <td className="cell-action">
        <div className="action-buttons">
          {isEditing ? (
            <>
              <button
                type="button"
                className="icon-btn save-btn"
                onClick={saveEdit}
                disabled={isBusy || draftTitle.trim().length === 0}
                title="Save"
                aria-label="Save task"
              >
                <Check size={17} strokeWidth={2.4} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn cancel-btn"
                onClick={cancelEditing}
                disabled={isBusy}
                title="Cancel"
                aria-label="Cancel edit"
              >
                <X size={17} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="icon-btn edit-btn"
                onClick={startEditing}
                disabled={isBusy}
                title="Edit task"
                aria-label={`Edit "${task.title}"`}
              >
                <Pencil size={17} strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn delete-btn"
                onClick={handleDelete}
                disabled={isBusy}
                title="Delete task"
                aria-label={`Delete "${task.title}"`}
              >
                <Trash2 size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

export default TaskRow;

