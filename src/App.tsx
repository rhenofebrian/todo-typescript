import { useEffect, useState } from "react";
import type { FilterStatus, Todo } from "./types/types";
import Form from "./components/Form";
import ToDoList from "./components/ToDoList";
import Filter from "./components/Filter";
import * as s from "./styles/style";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedData = localStorage.getItem("todos");
    return savedData ? (JSON.parse(savedData) as Todo[]) : [];
  });

  const [filter, setFilter] = useState<FilterStatus>("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filtered = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div style={s.container}>
      <h1>ToDo WebApp</h1>
      <Form onAdd={addTodo} />
      <Filter current={filter} onChange={setFilter} />
      <ToDoList todos={filtered} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
