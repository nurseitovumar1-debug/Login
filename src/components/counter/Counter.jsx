import { useState } from "react";
import styled from "styled-components";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  // обычный каунтер, думаю обьяснять не надо

  return (
    <Page>
      <h1>Counter</h1>
      <Count>{count}</Count>

      <Buttons>
        <Button onClick={decrement}>-</Button>
        <Button onClick={reset}>Reset</Button>
        <Button onClick={increment}>+</Button>
      </Buttons>
    </Page>
  );
}

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.pageBg};
  color: ${({ theme }) => theme.text};
  transition: all 0.3s ease;
`;

const Count = styled.h2`
  font-size: 48px;
  margin: 20px 0;
  color: ${({ theme }) => theme.text};
`;

const Buttons = styled.div`
  display: flex;
  gap: 12px;
`;

const Button = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  background: ${({ theme }) => theme.buttonBg};
  color: ${({ theme }) => theme.buttonText};
  transition: all 0.3s ease;

  &:hover {
    opacity: 0.8;
  }
`;
