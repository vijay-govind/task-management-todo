import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/taskSlice";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const addNewTask = () => {
    if (!title.trim()) return;

    dispatch(
      addTask({
        id: Date.now(),
        title,
        completed: false
      })
    );
    setTitle("");
  };

  return (
    <div className="task-form">
      <input
        className="input-text-style"
        placeholder="Enter task"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button className="btn-style add-task-btn" onClick={addNewTask}>
        Add Task
      </button>
    </div>
  );
};

export default TaskForm;
