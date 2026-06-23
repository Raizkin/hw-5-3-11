import styled from "styled-components";

const Wrapper = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border: 1px solid #bdbdbd;
  border-radius: 6px;
  outline: none;
`;

function Filter({ value, onChange }) {
  return (
    <Wrapper>
      <Label>Фільтр по назві</Label>

      <Input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Введіть текст..."
      />
    </Wrapper>
  );
}

export default Filter;