import { useState } from "react";

const TaskItem = ({ task, index, onDragStart, onDrop, setTasks }) => {
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [isDragging, setIsDragging] = useState(false);

  const toggleStatus = () => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = () => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  const saveEdit = () => {
    if (!title.trim()) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, title } : t))
    );
    setEdit(false);
  };

  return (
    <div
      className={`task-item-card 
        ${task.completed ? "task-completed-card" : "task-pending-card"}
        ${isDragging ? "dragging" : ""}
      `}
      draggable
      onDragStart={() => {
        setIsDragging(true);
        onDragStart(index);
      }}
      onDragEnd={() => setIsDragging(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(index)}
    >
      {/* Task Title */}
      {edit ? (
        <input
          value={title}
          type="text"
          onChange={(e) => setTitle(e.target.value)}
          className="input-text-style"
        />
      ) : (
        <div className={`task-title ${task.completed ? "task-completed" : ""}`}>
          {task.title}
        </div>
      )}

      {/* Status */}
      <div className="task-status">
        Status:
        <span className={task.completed ? "completed" : "pending"}>
          {task.completed ? " Completed" : " Pending"}
        </span>
      </div>

      {/* Actions */}
      <div className="task-actions-row">
        <button
          onClick={toggleStatus}
          className="btn-style tertiary-btn-style"
        >
          {task.completed ? "Mark as Pending" : "Mark as Completed"}
        </button>

        <div className="right-actions">
          {edit ? (
            <button onClick={saveEdit} className="btn-style add-task-btn">
              Save
            </button>
          ) : (
            <button
              onClick={() => setEdit(true)}
              className="btn-style secondary-btn-style"
            >
              Edit
            </button>
          )}
          <button
            onClick={deleteTask}
            className="btn-style danger-btn-style"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
