import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoItems({ todo }) {
  const [editTodo, setEditTodo] = useState(false);
  const [todoText, setTodoText] = useState(todo.todo);
  const { updateTodo, toggleComplete, deleteTodo } = useTodo();

  const edit = () => {
    updateTodo(todo.id, { ...todo, todo: todoText });
    setEditTodo(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  return (
    <div
      className={`border border-none rounded-2xl pl-3 pr-1 py-4 m-5 ${todo.completed ? "bg-slate-900 text-white" : "bg-gray-400 text-white"}`}
    >
      <input
        type="checkBox"
        checked={todo.completed}
        onChange={toggleCompleted}
      />
      <input
        type="text"
        value={todoText}
        readOnly= {!editTodo}
        onChange={(e) => setTodoText(e.target.value)}
        className={`mx-5 text-xl outline-none ${todo.completed ? "line-through" : ""}`}
      />
      <button className="border px-4 py-1 bg-white text-black border-none" onClick={() => {
        if(todo.completed) return
        if(editTodo){
          edit()
        } else {
        setEditTodo((prev) => !prev)
        }
      }}>
        {editTodo ? "save" : "edit"}
      </button>
      <button className="px-4 py-1 border mx-5 bg-white border-none active:bg-gray-800" onClick={() => deleteTodo(todo.id)}>❌</button>
    </div>
  );
}

export default TodoItems;
