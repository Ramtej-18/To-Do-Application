/**
 * TaskTable Component
 * -------------------
 * Displays the "Task List" section heading and the responsive table of tasks
 * with columns: Done, Task, Status, and Action.
 * Handles loading and empty-list states cleanly.
 */

import TaskRow from './TaskRow';

function TaskTable({
  tasks,
  isLoading,
  onToggleStatus,
  onUpdateTitle,
  onDeleteTask,
}) {
  const pendingCount = tasks.filter((task) => task.status !== 'completed').length;

  return (
    <section className="task-list-section" aria-label="Task List">
      <div className="section-header-row">
        <h2 className="section-heading">Task List</h2>
        {!isLoading && tasks.length > 0 && (
          <span className="pending-summary">{pendingCount} pending</span>
        )}
      </div>

      <div className="table-wrapper">
        {isLoading ? (
          <div className="table-empty-state">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="table-empty-state">
            No tasks yet. Add your first task above!
          </div>
        ) : (
          <table className="task-table">
            <thead>
              <tr>
                <th className="col-done">Done</th>
                <th className="col-task">Task</th>
                <th className="col-status">Status</th>
                <th className="col-action">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <TaskRow
                  key={task._id}
                  task={task}
                  onToggleStatus={onToggleStatus}
                  onUpdateTitle={onUpdateTitle}
                  onDeleteTask={onDeleteTask}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default TaskTable;

