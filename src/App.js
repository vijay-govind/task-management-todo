import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { FiMoon, FiSun, FiSearch, FiX } from "react-icons/fi";
import { useTaskContext } from "./context/TaskContext";
import "./styles.css";

const App = () => {
  const {
    filter,
    setFilter,
    searchValue,
    setSearchValue,
    theme,
    toggleTheme,
    filteredTasks,
    filterNames
  } = useTaskContext();

  return (
    <div className="app">
      <div className="header-title">
        <h1 className="mb-0-20">Task Management App</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? (
            <>
              <FiMoon /> Dark Mode
            </>
          ) : (
            <>
              <FiSun /> Light Mode
            </>
          )}
        </button>
      </div>

      <TaskForm />

      <div className="filter-search-row">
        <div className="filters-container">
          <span className="filter-by">Filter By:</span>
          {filterNames.map(val => (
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

        <div className="task-search-container">
          <input
            type="text"
            placeholder="Search task"
            value={searchValue}
            onChange={e => setSearchValue(e.target.value.toLowerCase())}
            className="task-search-input"
          />

          {searchValue ? (
            <FiX
              className="search-clear-icon"
              onClick={() => setSearchValue("")}
            />
          ) : (
            <FiSearch className="search-icon" />
          )}
        </div>
      </div>

      <TaskList tasks={filteredTasks} />
    </div>
  );
};

export default App;
