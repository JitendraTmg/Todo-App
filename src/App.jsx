import { useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  return (
    <div className="App flex flex-col items-center justify-center  text-violet-500 bg-gray-100 ">
      <h1 className="text-3xl p-4">Welcome TODO APP</h1>
      <TodoForm setTodos={setTodos} />
      <TodoList todos={todos} />
    </div>
  )
}

export default App;