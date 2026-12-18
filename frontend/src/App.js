import { useState, useEffect } from "react";
import "./App.css";

const STORAGE_KEY = "pastel_daily_tasks_v1";

const CATEGORIES = [
  { id: "meeting", label: "Meeting" },
  { id: "study", label: "Study" },
  { id: "travelling", label: "Travelling" },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (err) {
      console.error("Failed to load tasks from localStorage:", err);
    }
    return [
      {
        id: 1,
        title: "Team sync & sprint planning",
        category: "meeting",
        date: "2026-12-16",
        time: "10:00 AM",
        completed: false,
      },
      {
        id: 2,
        title: "Review React & Docker notes",
        category: "study",
        date: "2026-12-16",
        time: "02:30 PM",
        completed: false,
      },
      {
        id: 3,
        title: "Book evening commute ticket",
        category: "travelling",
        date: "2026-12-16",
        time: "06:00 PM",
        completed: false,
      },
    ];
  });

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("meeting");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.error("Failed to save tasks to localStorage:", err);
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      category,
      date,
      time,
      completed: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setDate("");
    setTime("");
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const filteredTasks =
    activeFilter === "all"
      ? tasks
      : tasks.filter((task) => task.category === activeFilter);

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>Daily Task</h1>
          <p>Stay on top of meetings, study sessions, and plans</p>
        </div>
        <span className="task-count">
          {tasks.filter((t) => !t.completed).length} remaining
        </span>
      </header>

      <form className="task-form-card" onSubmit={handleAddTask}>
        <div className="form-row-top">
          <input
            className="task-input"
            type="text"
            placeholder="Create new task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <button className="add-btn" type="submit">
            + Add Task
          </button>
        </div>

        <div className="form-row-bottom">
          <label className="field-group">
            <span>Category</span>
            <select
              className="category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </label>

          <label className="field-group">
            <span>Date</span>
            <input
              className="date-input"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>

          <label className="field-group">
            <span>Time</span>
            <input
              className="time-input"
              type="text"
              placeholder="e.g. 04:30 PM"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </label>
        </div>
      </form>

      <div className="filter-bar">
        <button
          type="button"
          className={`filter-chip ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All ({tasks.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-chip ${activeFilter === cat.id ? "active" : ""}`}
            onClick={() => setActiveFilter(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            No tasks in this view yet. Add one above to get started.
          </div>
        ) : (
          filteredTasks.map((task) => {
            const catLabel =
              CATEGORIES.find((c) => c.id === task.category)?.label || "Meeting";

            return (
              <div
                key={task.id}
                className={`task-card ${task.category || "meeting"} ${
                  task.completed ? "completed" : ""
                }`}
              >
                <div className="task-left">
                  <input
                    type="checkbox"
                    className="task-checkbox"
                    checked={Boolean(task.completed)}
                    onChange={() => handleToggleComplete(task.id)}
                    aria-label={`Mark "${task.title}" as completed`}
                  />
                  <div>
                    <div className="task-meta">
                      <span className="task-tag">{catLabel}</span>
                      {task.date && <span className="task-time">{task.date}</span>}
                      {task.time && <span className="task-time">{task.time}</span>}
                    </div>
                    <h3 className="task-title">{task.title}</h3>
                  </div>
                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
