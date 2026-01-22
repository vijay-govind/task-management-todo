import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  deleteTask,
  editTask,
  toggleStatus
} from "../store/taskSlice";

const TaskItem = ({ task, index, onDragStart, onDrop }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [title, setTitle] = useState(task.title);

  return (
    <div
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={e => e.preventDefault()}
      onDrop={() => onDrop(index)}
      className={`task-item-card ${
        task.completed ? "task-completed-card" : "task-pending-card"
      }`}
    >
      {edit ? (
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input-text-style"
        />
      ) : (
        <div className={`task-title ${task.completed ? "task-completed" : ""}`}>
          {task.title}
        </div>
      )}

      <div className="task-status">
        Status:
        <span className={task.completed ? "completed" : "pending"}>
          {task.completed ? " Completed" : " Pending"}
        </span>
      </div>

      <div className="task-actions-row">
        <button
          className="btn-style tertiary-btn-style"
          onClick={() => dispatch(toggleStatus(task.id))}
        >
          {task.completed ? "Mark as Pending" : "Mark as Completed"}
        </button>

        <div className="right-actions">
          {edit ? (
            <button
              className="btn-style add-task-btn"
              onClick={() => {
                dispatch(editTask({ id: task.id, title }));
                setEdit(false);
              }}
            >
              Save
            </button>
          ) : (
            <button
              className="btn-style secondary-btn-style"
              onClick={() => setEdit(true)}
            >
              Edit
            </button>
          )}

          <button
            className="btn-style danger-btn-style"
            onClick={() => dispatch(deleteTask(task.id))}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
