import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { FiMoon, FiSun, FiSearch, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import {
  setFilter,
  setSearchValue,
  toggleTheme
} from "./store/taskSlice";
import "./styles.css";

const App = () => {
  const dispatch = useDispatch();
  const { tasks, filter, searchValue, theme } = useSelector(
    state => state.task
  );

  const filterNames = [
    { id: 0, name: "All" },
    { id: 1, name: "Completed" },
    { id: 2, name: "Pending" }
  ];

  const filteredTasks = tasks.filter(task => {
    if (filter === 1 && !task.completed) return false;
    if (filter === 2 && task.completed) return false;

    if (searchValue) {
      return task.title.toLowerCase().includes(searchValue);
    }
    return true;
  });

  return (
    <div className="app">
      <div className="header-title">
        <h1 className="mg-block">Task Management App</h1>

        <button className="theme-toggle" onClick={() => dispatch(toggleTheme())}>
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

      <TaskForm />

      <div className="filter-search-row">
        {/* FILTER */}
        <div className="filters-container">
          <span className="filter-by">Filter By:</span>
          {filterNames.map(val => (
            <button
              key={val.id}
              onClick={() => dispatch(setFilter(val.id))}
              className={`filter-tabs ${
                filter === val.id ? "active-filter" : ""
              }`}
            >
              {val.name}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <div className="task-search-container">
          <input
            type="text"
            placeholder="Search task"
            value={searchValue}
            onChange={e =>
              dispatch(setSearchValue(e.target.value.toLowerCase()))
            }
            className="task-search-input"
          />

          {searchValue ? (
            <FiX
              className="search-clear-icon"
              onClick={() => dispatch(setSearchValue(""))}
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
