import { useState } from "react";
import styled from "styled-components";

const Form = styled.form`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #bdbdbd;
  border-radius: 6px;
  outline: none;
`;

const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  background: #4caf50;
  color: white;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background: #43a047;
  }
`;

function TodoEditor({ onAddTodo }) {
  const [textValue, setTextValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (textValue.trim() === "") {
      return;
    }

    onAddTodo(textValue.trim());
    setTextValue("");
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Введіть нове завдання..."
        value={textValue}
        onChange={(e) => setTextValue(e.target.value)}
      />

      <Button type="submit">Create</Button>
    </Form>
  );
}

export default TodoEditor;