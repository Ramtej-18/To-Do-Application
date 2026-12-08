/**
 * Header Component
 * ----------------
 * Renders the top header of the To-Do card with:
 * - Checklist icon badge
 * - App title ("My To-Do List") and subtitle
 * - Live task count pill badge
 */

import { ListChecks, ListTodo } from 'lucide-react';

function Header({ totalTasks, completedTasks }) {
  return (
    <header className="todo-header">
      <div className="todo-header-left">
        {/* Rounded-square teal icon badge */}
        <div className="header-icon-box" aria-hidden="true">
          <ListChecks size={24} strokeWidth={2.2} />
        </div>

        <div>
          <h1 className="todo-title">My To-Do List</h1>
          <p className="todo-subtitle">Manage your daily tasks efficiently.</p>
        </div>
      </div>

      {/* Dynamic task counter badges */}
      <div className="header-badges">
        <div className="task-count-badge" aria-label={`Total tasks: ${totalTasks}`}>
          <ListTodo size={15} strokeWidth={2.2} aria-hidden="true" />
          <span>
            {totalTasks} {totalTasks === 1 ? 'Task' : 'Tasks'}
          </span>
        </div>

        {totalTasks > 0 && (
          <div
            className="task-done-badge"
            aria-label={`Completed tasks: ${completedTasks}`}
          >
            <span>
              {completedTasks}/{totalTasks} Done
            </span>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

