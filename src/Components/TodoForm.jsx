import { useState } from "react";

function TodoForm({ setTodos }) {
  const [todo, setTodo] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;
    setTodos((prev) => [...prev, { text: todo, done: false }]);
    setTodo("");
  };

  return (
    <div className="w-full max-w-lg px-4">
      <div className="bg-linear-to-br from-violet-500 to-purple-700 rounded-2xl p-8 shadow-xl">
        <h2 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          ✅ My Todo List
        </h2>
        <form onSubmit={handleAddTodo} className="flex gap-3">
          <input
            type="text"
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button
            type="submit"
            className="bg-white text-violet-700 font-semibold px-5 py-3 rounded-xl hover:bg-violet-100 transition-all duration-200"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;