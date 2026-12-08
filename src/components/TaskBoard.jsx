
import React from "react";
import TaskColumn from "./TaskColumn";

function TaskBoard({ tasks, onEdit, onDelete, onMove, onAddTask }) {
  const columns = [
    {
      title: "To Do",
      status: "todo",
      description: "Tasks waiting to be started",
    },
    {
      title: "In Progress",
      status: "in-progress",
      description: "Currently working on",
    },
    {
      title: "Completed",
      status: "completed",
      description: "Successfully finished",
    },
  ];

  return (
    <section className="board-section" id="board">
      <div className="board-heading">
        <div>
          <h2>My Task Board</h2>
          <p>Organize your work and keep things moving.</p>
        </div>

        <button
          type="button"
          className="add-task-button"
          onClick={onAddTask}
        >
          <span>＋</span> Add New Task
        </button>
      </div>

      <div className="board-columns">
        {columns.map((column) => (
          <TaskColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={tasks.filter(
              (task) => task.status === column.status
            )}
            onEdit={onEdit}
            onDelete={onDelete}
            onMove={onMove}
          />
        ))}
      </div>
    </section>
  );
}

export default TaskBoard;
