Todo App
A clean and stylish Todo application built with React and Tailwind CSS. Supports adding, editing, deleting, and checking off todos — with data persistence via localStorage.

🚀 Features

Add new todos
Edit existing todos inline
Delete todos
Check/uncheck todos with strikethrough
Data persists on page refresh via localStorage
Responsive and stylish UI with a background image


🗂️ Project Structure
src/
├── App.jsx
└── Components/
    ├── TodoForm.jsx
    └── TodoList.jsx

🧩 Components
App.jsx

Holds the todos state
Loads todos from localStorage on first render using a lazy initializer
Syncs todos to localStorage on every change using useEffect
Passes todos and setTodos down to child components

TodoForm.jsx

Controlled input for typing a new todo
Validates against empty input with trim()
Adds a new todo object { text, done: false } to the list on submit
Submits on both button click and Enter key via onSubmit

TodoList.jsx

Renders the list of todos
Check — toggles done on a todo, applies strikethrough styling
Edit — switches the todo to an inline input, pre-filled with current text
Save — updates the todo text in the array and exits edit mode
Delete — removes the todo from the array by index


🛠️ Tech Stack
TechnologyPurposeReactUI and state managementTailwind CSSStylinglocalStorageData persistence