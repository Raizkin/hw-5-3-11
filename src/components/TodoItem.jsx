import styled from "styled-components";

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
`;

const Text = styled.span`
  flex: 1;
  font-size: 16px;
  text-decoration: ${(props) =>
    props.$completed ? "line-through" : "none"};
  color: ${(props) => (props.$completed ? "#888" : "#000")};
`;

const DeleteButton = styled.button`
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #f44336;
  color: #fff;
  cursor: pointer;

  &:hover {
    background: #d32f2f;
  }
`;

function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <Item>
      <Checkbox
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <Text $completed={todo.completed}>
        {todo.text}
      </Text>

      <DeleteButton onClick={() => onDelete(todo.id)}>
        Delete
      </DeleteButton>
    </Item>
  );
}

export default TodoItem;