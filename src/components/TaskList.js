import { useDispatch, useSelector } from "react-redux";
import { reorderTasks } from "../store/taskSlice";
import TaskItem from "./TaskItem";
import { useState } from "react";

const TaskList = ({ tasks }) => {
  const dispatch = useDispatch();
  const allTasks = useSelector(state => state.task.tasks);
  const [dragIndex, setDragIndex] = useState(null);

  const onDragStart = index => {
    setDragIndex(index);
  };

  const onDrop = dropIndex => {
    if (dragIndex === null) return;

    const updated = [...allTasks];
    const dragged = updated[dragIndex];

    updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, dragged);

    dispatch(reorderTasks(updated));
    setDragIndex(null);
  };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <TaskItem
          key={task.id}
          task={task}
          index={index}
          onDragStart={onDragStart}
          onDrop={onDrop}
        />
      ))}
    </div>
  );
};

export default TaskList;
