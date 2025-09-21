import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const initialState = {
  list: JSON.parse(localStorage.getItem("tasks")) || [],
  filter: "all",
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = { id: nextId++, description: action.payload, isDone: false };
      state.list.push(newTask);
      localStorage.setItem("tasks", JSON.stringify(state.list));
    },
    toggleTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
      localStorage.setItem("tasks", JSON.stringify(state.list));
    },
    editTask: (state, action) => {
      const { id, newDesc } = action.payload;
      const task = state.list.find((t) => t.id === id);
      if (task) task.description = newDesc;
      localStorage.setItem("tasks", JSON.stringify(state.list));
    },
    deleteTask: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.list));
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;
