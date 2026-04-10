import { useState } from "react";

function TodoForm({setTodos}) {
  const [todo, setTodo] = useState("");
  const handleAddTodo = (e) => {
    console.log(todo);
    e.preventDefault();
    setTodos((prevTodos) => [...prevTodos, todo]);
    setTodo("");
  }
  return (
    <div className="flex justify-center items-start  bg-gray-100 p-8">
      <div className=" max-w-lg bg-violet-300 rounded-xl p-6">
        <form action="">
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-2xl font-bold text-white">ToDo List</h2>
            <div className="flex gap-2 w-full justify-center">
              <input
                type="text"
                placeholder="Enter your todo"
                className="border p-2 bg-amber-50 rounded w-2/3"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
              />
              <button
                onClick={handleAddTodo}
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Add Todo
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;