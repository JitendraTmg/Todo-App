import TodoForm from "./Components/TodoForm";

function App() {
  return (
    <div className="App flex flex-col items-center justify-center  text-violet-500 bg-gray-100 ">
      <h1 className="text-3xl p-4">Welcome TODO APP</h1>
      <TodoForm />
    </div>
  );
}

export default App;