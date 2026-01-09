import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const filterNames = [
    { id: 0, name: "All" },
    { id: 1, name: "Completed" },
    { id: 2, name: "Pending" },
  ];

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  useEffect(() => {
    if (tasks.length) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 1) return task.completed;
    if (filter === 2) return !task.completed;

    if (searchValue) {
      return task.title.toLowerCase().includes(searchValue);
    }
    return true;
  });

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        filter,
        setFilter,
        searchValue,
        setSearchValue,
        theme,
        toggleTheme,
        filteredTasks,
        filterNames
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => useContext(TaskContext);
