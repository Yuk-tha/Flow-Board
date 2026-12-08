
import React from "react";
import TaskCard from "./TaskCard";

function TaskColumn({ title, status, tasks, onEdit, onDelete, onMove }) {
  const columnIcons = {
    todo: "☷",
    "in-progress": "◷",
    completed: "✓",
  };

  return (
    <section className={`task-column column-${status}`}>
      <div className="column-header">
        <div className="column-heading">
          <span className={`column-icon icon-${status}`}>
            {columnIcons[status]}
          </span>

          <h3>{title}</h3>

          <span className="task-count">{tasks.length}</span>
        </div>

        <span className="column-menu">•••</span>
      </div>

      <div className="column-tasks">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))
        ) : (
          <div className="empty-column">
            <span>✦</span>
            <p>No tasks here yet</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default TaskColumn;
