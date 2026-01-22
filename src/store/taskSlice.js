import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  filter: 0,
  searchValue: "",
  theme: localStorage.getItem("theme") || "light"
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: (state, action) => {
      console.log("addTask:",state, "action:",action)
      state.tasks.unshift(action.payload);
    },

    editTask: (state, action) => {
      const { id, title } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) task.title = title;
    },

    deleteTask: (state, action) => {
      console.log("deleteTask:",state?.tasks, "payload:", action.payload)
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },

    toggleStatus: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },

    reorderTasks: (state, action) => {
      state.tasks = action.payload;
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setSearchValue: (state, action) => {
      state.searchValue = action.payload;
    },

    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
      document.body.setAttribute("data-theme", state.theme);
      localStorage.setItem("theme", state.theme);
    }
  }
});

export const {
  addTask,
  editTask,
  deleteTask,
  toggleStatus,
  reorderTasks,
  setFilter,
  setSearchValue,
  toggleTheme
} = taskSlice.actions;

export default taskSlice.reducer;
