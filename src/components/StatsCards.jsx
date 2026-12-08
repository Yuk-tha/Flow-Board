
import React from "react";

function StatsCards({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;
  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: "▤",
      color: "stat-orange",
      description: "All your tasks",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: "◷",
      color: "stat-purple",
      description: "Currently working",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: "✓",
      color: "stat-green",
      description: "Successfully finished",
    },
    {
      title: "To Do",
      value: pendingTasks,
      icon: "☷",
      color: "stat-blue",
      description: "Waiting to start",
    },
  ];

  return (
    <section className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>
          <div className={`stat-icon ${stat.color}`}>
            {stat.icon}
          </div>

          <div className="stat-content">
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
            <span>{stat.description}</span>
          </div>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;
