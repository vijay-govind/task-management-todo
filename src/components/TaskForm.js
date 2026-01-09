import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const { setTasks } = useTaskContext();

  const addTask = () => {
    if (!title.trim()) return;

    setTasks(prev => [
      { id: Date.now(), title, completed: false },
      ...prev
    ]);
    setTitle("");
  };

  return (
    <div className="task-form">
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="input-text-style"
      />
      <button className="btn-style add-task-btn" onClick={addTask}>
        Add Task
      </button>
    </div>
  );
};

export default TaskForm;
