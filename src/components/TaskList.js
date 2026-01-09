import { useState } from "react";
import TaskItem from "./TaskItem";
import { useTaskContext } from "../context/TaskContext";

const TaskList = ({ tasks }) => {
  const { setTasks } = useTaskContext();
  const [dragIndex, setDragIndex] = useState(null);

  const handleDragStart = index => setDragIndex(index);

  const handleDrop = dropIndex => {
    if (dragIndex === null || dragIndex === dropIndex) return;

    const updatedTasks = [...tasks];
    const draggedItem = updatedTasks[dragIndex];

    updatedTasks.splice(dragIndex, 1);
    updatedTasks.splice(dropIndex, 0, draggedItem);

    setTasks(updatedTasks);
    setDragIndex(null);
  };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          index={index}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
};

export default TaskList;
