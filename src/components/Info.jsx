import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
`;

const Card = styled.div`
  padding: 15px 20px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
`;

function Info({ total, completed }) {
  return (
    <Wrapper>
      <Card>Всього завдань: {total}</Card>
      <Card>Виконано: {completed}</Card>
    </Wrapper>
  );
}

export default Info;