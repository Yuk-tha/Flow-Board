
import React from "react";

function TaskCard({ task, onEdit, onDelete, onMove }) {
  const priorityClass = `priority-${task.priority}`;

  const formatDate = (date) => {
    if (!date) return "No due date";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const getNextStatus = () => {
    if (task.status === "todo") return "in-progress";
    if (task.status === "in-progress") return "completed";
    return "todo";
  };

  const getMoveLabel = () => {
    if (task.status === "todo") return "Start task →";
    if (task.status === "in-progress") return "Complete task ✓";
    return "Move to To Do ↺";
  };

  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`priority-badge ${priorityClass}`}>
          {task.priority} Priority
        </span>

        <div className="task-menu">
          <button
            type="button"
            className="task-action"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            ✎
          </button>

          <button
            type="button"
            className="task-action delete-action"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
          >
            ×
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="task-card-footer">
        <span className="task-due-date">
          ◷ {formatDate(task.dueDate)}
        </span>

        <span className="task-assignee">
          {task.assignee || "You"}
        </span>
      </div>

      <button
        type="button"
        className="task-move-button"
        onClick={() => onMove(task.id, getNextStatus())}
      >
        {getMoveLabel()}
      </button>
    </article>
  );
}

export default TaskCard;
