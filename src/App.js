import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { FiMoon, FiSun, FiSearch, FiX } from "react-icons/fi";
import "./styles.css";
// import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const filterNames = [
    { id: 0, name: "All" },
    { id: 1, name: "Completed" },
    { id: 2, name: "Pending" },
  ];
  // Load tasks from LocalStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  // Save tasks to LocalStorage
  useEffect(() => {
    if (tasks.length) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, filter]);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 1) return task.completed;
    if (filter === 2) return !task.completed;

    if (searchValue) {
      return task.title.toLowerCase().includes(searchValue);
    }

    return true;
  });

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value.toLowerCase());
  };

  const handleClearSearch = () => {
    setSearchValue("");
  };

  return (
    <div className="app">
      <div className="header-title">
        <h1 className="mg-block">Task Management App</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? (
            <>
              <FiMoon className="theme-icon" /> Dark Mode
            </>
          ) : (
            <>
              <FiSun className="theme-icon" /> Light Mode
            </>
          )}
        </button>
      </div>

      <TaskForm setTasks={setTasks} />

      {/* <div className="filters-container">
        <span className="mt-5">Filter By:</span>
        {filterNames.map((val) => (
          <button
            key={val.id}
            onClick={() => setFilter(val.id)}
            className={`filter-tabs ${
              filter === val.id ? "active-filter" : ""
            }`}
          >
            {val.name}
          </button>
        ))}
      </div> */}

      <div className="filter-search-row">
        <div className="filters-container">
          <span className="filter-by">Filter By:</span>
          {filterNames.map((val) => (
            <button
              key={val.id}
              onClick={() => setFilter(val.id)}
              className={`filter-tabs ${
                filter === val.id ? "active-filter" : ""
              }`}
            >
              {val.name}
            </button>
          ))}
        </div>

        {/* RIGHT: SEARCH */}
        <div className="task-search-container">
          <input
            type="text"
            placeholder="Search task"
            value={searchValue}
            onChange={handleSearchChange}
            className="task-search-input"
          />

          {searchValue ? (
            <FiX className="search-clear-icon" onClick={handleClearSearch} />
          ) : (
            <FiSearch className="search-icon" />
          )}
        </div>
      </div>

      <TaskList tasks={filteredTasks} setTasks={setTasks} />
    </div>
  );
};

export default App;
