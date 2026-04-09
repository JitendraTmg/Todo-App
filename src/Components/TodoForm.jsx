import { useState } from "react";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const handleAddTodo = (e) => {
    alert(`Todo added: ${todo}`);
    e.preventDefault();
  }
  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 p-8">
      <div className="w-full max-w-lg bg-violet-300 rounded-xl p-6">
        <form action="">
          <div className="flex flex-col items-center gap-3">
            <h2 className="text-2xl font-bold text-white">ToDo List</h2>
            <div className="flex gap-2 w-full justify-center">
              <input
                type="text"
                placeholder="Enter your todo"
                className="border p-2 bg-amber-50 rounded w-2/3"
                values={todo}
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

          <h2 className="mt-5 mb-2 font-semibold text-white text-lg">Your Todos</h2>

          <div className="todos flex flex-col gap-2">
            <div className="todo flex items-center justify-between bg-white rounded-lg px-4 py-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 accent-violet-500 cursor-pointer" />
                <div className="text text-sm text-gray-700">
                  Lorem ipsum, dolor sit amet consectetur adipisicing.
                </div>
              </div>
              <div className="flex gap-2">
                <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm">Edit</button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Delete</button>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}

export default TodoForm;