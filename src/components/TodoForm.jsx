import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();
  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add}>
      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="border px-4 py-2 outline-none rounded-2xl bg-white"
        placeholder="enter task here"
      />
      <button
        type="submit"
        className="border px-4 py-2 rounded-2xl mx-5 bg-white active:text-white active:bg-slate-800"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
