import { configureStore, createSlice, nanoid } from "@reduxjs/toolkit";
import { createSelector } from "reselect"; // ✅ Add this

// ✅ Todo Slice + Reducers
const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (text) => ({
        payload: { id: nanoid(), text, completed: false },
      }),
    },
    deleteTodo: (state, action) =>
      state.filter((todo) => todo.id !== action.payload),
    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.text = newText;
    },
  },
});

// ✅ Export Actions
export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;

// ✅ Selector using Reselect
const selectTodos = (state) => state.todos;
export const selectAllTodos = createSelector([selectTodos], (todos) => todos);

// ✅ Configure Store
const store = configureStore({
  reducer: {
    todos: todoSlice.reducer,
  },
});

export default store;