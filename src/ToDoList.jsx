import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, editTodo, selectAllTodos } from "./Store.js";

const TodoList = () => {
  const dispatch = useDispatch();
  const todos = useSelector(selectAllTodos);
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [newText, setNewText] = useState("");

  const handleAdd = () => {
    if (task.trim()) {
      dispatch(addTodo(task));
      setTask("");
    }
  };

  return (
    <div className="todo-container">
      <h1>Redux Toolkit Todo App</h1>

      {/* Input Section */}
      <div className="todo-input">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>Add Task</button>
      </div>

      {/* List Section */}
      <ol className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            {editId === todo.id ? (
              <>
                <input
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                />
                <button
                  onClick={() => {
                    dispatch(editTodo({ id: todo.id, newText }));
                    setEditId(null);
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button onClick={() => setEditId(todo.id)}>Edit</button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TodoList;
