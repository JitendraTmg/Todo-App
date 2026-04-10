function TodoList ({todos}){
    const handleDelete = (index) => {
        alert(`Todo deleted: ${todos[index]}`);
    }
    return (
        <div className="max-w-lg bg-violet-300 rounded-xl p-6 mt-4 w-full">
            <h2 className="text-2xl font-bold text-white text-center mb-4">Your Todos</h2>
            {todos.map((item, index) => (
                <div key={index} className="todo flex items-center justify-between bg-white rounded-lg m-2 px-4 py-2">
                    <div className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 accent-violet-500 cursor-pointer" />
                        <div className="text text-sm text-gray-700">
                            {item}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm">Edit</button>
                        <button onClick={() => handleDelete(index)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Delete</button>
                    </div>
                </div>
            ))}
        </div>
    )
}
export default TodoList;