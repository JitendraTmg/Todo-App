import { useState } from "react";

function TodoList({ todos, setTodos }) {
    const [editIndex, setEditIndex] = useState(null);
    const [editText, setEditText] = useState("");

    function handleDelete(indexToDelete) {
        setTodos((prev) => prev.filter((_, index) => index !== indexToDelete));
    }

    function handleEdit(index) {
        setEditIndex(index);
        setEditText(todos[index].text);
    }

    function handleSave(index) {
        setTodos((prev) => prev.map((item, i) => i === index ? { ...item, text: editText } : item));
        setEditIndex(null);
        setEditText("");
    }

    function handleCheck(index) {
        setTodos((prev) => prev.map((item, i) => i === index ? { ...item, done: !item.done } : item));
    }

    return (
        <div className="w-full max-w-lg px-4 mt-4">
            <div className="bg-linear-to-br from-violet-500 to-purple-700 rounded-2xl p-6 shadow-xl">
                <h2 className="text-2xl font-bold text-white text-center mb-4 tracking-wide">Your Todos</h2>

                {todos.length === 0 ? (
                    <p className="text-white/60 text-center py-6">Nothing to do yet. Add a task above!</p>
                ) : (
                    <div className="flex flex-col gap-2">
                        {todos.map((item, index) => (
                            <div key={index} className="flex items-center justify-between bg-white/20 border border-white/20 rounded-xl px-4 py-3 gap-3">
                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                    <input
                                        type="checkbox"
                                        checked={item.done}
                                        onChange={() => handleCheck(index)}
                                        className="w-4 h-4 accent-white cursor-pointer shrink-0"
                                    />
                                    {editIndex === index ? (
                                        <input
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            className="flex-1 bg-white/20 border border-white/30 text-white placeholder-white/50 px-2 py-1 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
                                            autoFocus
                                        />
                                    ) : (
                                        <span className={`text-base truncate ${item.done ? "line-through text-white/40" : "text-white"}`}>
                                            {item.text}
                                        </span>
                                    )}
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    {editIndex === index ? (
                                        <button onClick={() => handleSave(index)} className="bg-white text-violet-700 font-semibold px-3 py-1 rounded-lg hover:bg-violet-100 transition-all text-sm">Save</button>
                                    ) : (
                                        <button onClick={() => handleEdit(index)} className="bg-white/20 border border-white/30 text-white px-3 py-1 rounded-lg hover:bg-white/30 transition-all text-sm">Edit</button>
                                    )}
                                    <button onClick={() => handleDelete(index)} className="bg-red-400/80 text-white px-3 py-1 rounded-lg hover:bg-red-500 transition-all text-sm">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default TodoList;