
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import TaskBoard from "./components/TaskBoard";
import TaskModal from "./components/TaskModal";
import "./App.css";

const initialTasks = [
  {
    id: 1,
    title: "Design landing page",
    description: "Create a clean and modern landing page layout.",
    priority: "high",
    status: "todo",
    dueDate: "2026-12-12",
    assignee: "Yuktha",
  },
  {
    id: 2,
    title: "Create wireframes",
    description: "Prepare wireframes for the dashboard screens.",
    priority: "medium",
    status: "todo",
    dueDate: "2026-12-14",
    assignee: "Yuktha",
  },
  {
    id: 3,
    title: "Build navigation",
    description: "Develop responsive navigation components.",
    priority: "high",
    status: "in-progress",
    dueDate: "2026-12-10",
    assignee: "Yuktha",
  },
  {
    id: 4,
    title: "Set up project",
    description: "Initialize the React project and folder structure.",
    priority: "low",
    status: "completed",
    dueDate: "2026-12-07",
    assignee: "Yuktha",
  },
  {
    id: 5,
    title: "Choose color palette",
    description: "Finalize the visual theme for the application.",
    priority: "medium",
    status: "completed",
    dueDate: "2026-12-08",
    assignee: "Yuktha",
  },
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleAddTask = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmed) {
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );
    }
  };

  const handleMoveTask = (id, newStatus) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingTask.id
            ? { ...task, ...taskData }
            : task
        )
      );
    } else {
      const newTask = {
        ...taskData,
        id: Date.now(),
      };

      setTasks((previousTasks) => [newTask, ...previousTasks]);
    }

    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">
          <StatsCards tasks={tasks} />

          <TaskBoard
            tasks={tasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onMove={handleMoveTask}
            onAddTask={handleAddTask}
          />
        </div>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  );
}

export default App;
