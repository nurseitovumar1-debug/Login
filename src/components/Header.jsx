import styled from "styled-components";

export default function Header({
  isLoggedIn,
  onNavigate,
  onLogout,
  toggleTheme,
  themeName,
}) //чтобы компонент Header отображал заголовок страницы, переключатель темы и кнопки навигации, если пользователь вошел в систему
{
  return (
    <Container>
      <Title>A Typical Page</Title>

      <ThemeSwitcher onClick={toggleTheme}>
        <Ball isLight={themeName === "light"} /> {/*чтобы при клике на переключатель темы вызывалась функция toggleTheme, которая переключает тему между светлой и темной*/}
      </ThemeSwitcher>

      {isLoggedIn && (
        <Actions>
          <button onClick={() => onNavigate("counter")}>Counter</button> {/*чтоб при клике на кнопку "Counter" открывался компонент Counter*/}
          <button onClick={() => onNavigate("users")}>Users</button>
          <button onClick={() => onNavigate("admin")}>Admin</button>
          <button onClick={() => onNavigate("rick")}>Rick & Morty</button>
          <LogoutButton onClick={onLogout}>Logout</LogoutButton>
        </Actions>
      )}
    </Container>
  );
}

//стили

const Container = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 40px;
  background: ${({ theme }) => theme.headerBg};
  background: none;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Title = styled.h1`
  margin: 0;
  flex: 1;
`;

const ThemeSwitcher = styled.div`
  width: 60px;
  height: 28px;
  background: #ffffff;
  border-radius: 14px;
  position: relative;
  cursor: pointer;
  margin: 0 auto;
  margin-right: 20px;
`;

const Ball = styled.div`
  width: 24px;
  height: 24px;
  background: ${({ isLight }) => (isLight ? "#466fec" : "#222")};
  border-radius: 50%;
  position: absolute;
  top: 2px;
  left: ${({ isLight }) => (isLight ? "34px" : "2px")};
  transition: all 0.3s ease;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;

  button {
    padding: 6px 12px;
    cursor: pointer;
    background: transparent;
    border: 1px solid white;
    border-radius: 8px;
    color: white;
    font-weight: bold;

    &:hover {
      background: white;
      color: #1f1f1f;
    }
  }
`;

const LogoutButton = styled.button`
  padding: 6px 12px;
  cursor: pointer;
  background: red;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
`;
