import { useState, useEffect } from "react";
import styled from "styled-components";
import { nanoid } from "nanoid";

import initialTodos from "./data/todo.json";

import Info from "./components/Info";
import TodoEditor from "./components/TodoEditor";
import Filter from "./components/Filter";
import TodoList from "./components/TodoList";
import Timer from "./components/Timer";

const Container = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 25px;
  background: #f5f5f5;
  border-radius: 10px;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 25px;
`;

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return JSON.parse(savedTodos);
    }

    return initialTodos;
  });
  const [filter, setFilter] = useState("");
  
  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: nanoid(),
      text,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(filter.toLowerCase()),
  );

  const completedTodos = todos.filter((todo) => todo.completed).length;

  return (
    <Container>
      <Title>Todo List</Title>

      <Info total={todos.length} completed={completedTodos} />

      <TodoEditor onAddTodo={addTodo} />

      <Filter value={filter} onChange={setFilter} />

      <TodoList
        todos={filteredTodos}
        onDelete={deleteTodo}
        onToggle={toggleTodo}
      />
      <Timer />
    </Container>
  );
}

export default App;
