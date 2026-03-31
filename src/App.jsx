import { useEffect, useState } from "react"
import { TodoForm, TodoItems } from "./components"
import { TodoProvider } from "./context/TodoContext"

function App() {
  
  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((prev) => [{id: Date.now(), ...todo}, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? todo : prevTodo))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))
    if(todos && todos.length > 0){
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{todos, addTodo, updateTodo, toggleComplete, deleteTodo}}>
      <div className="flex flex-col h-screen justify-center items-center">
      <div>
        <h1 className="text-4xl font-bold py-5">ToDo App</h1>
      </div>
      <div className="border bg-slate-200 pl-4 pr-1 py-5 rounded-2xl">
        <TodoForm/>
      </div>
      <div className="border px-8 py-5 my-5 h-auto w-150 flex flex-row flex-wrap overflow-auto rounded-2xl bg-slate-200">
        {todos.map((todo) => (
          <div key={todo.id}>
            <TodoItems todo={todo}/>
          </div>
        ))}
      </div>
    </div>
    </TodoProvider>
  )
}

export default App
