import { useState } from "react";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import Header from "./components/Header";
import Login from "./components/login/Login";
import Counter from "./components/counter/Counter";
import Users from "./components/users/Users";
import Admin from "./components/admin/Admin";
import RickAndMorty from "./components/rick&morty/Rick&Morty";

const lightTheme = {
  pageBg: `linear-gradient(
    to right bottom,
    #2fcdc3,
    #4f4cfd,
    #8a43c6,
    #ed3e83
  )`,
  headerBg: `background: none`,
  cardBg: "#ffffff",
  text: "#1f1f1f",
  buttonBg: "#1f1f1f",
  buttonText: "#ffffff",

  innerHeight: `100vh`,
};

const darkTheme = {
  pageBg: `linear-gradient(
    to right bottom,
    #1c1c1c,
    #3a3a3a,
    #5a5a5a,
    #7f1f7f
  )`,
  headerBg: `linear-gradient(
    to right bottom,
    #1c1c1c,
    #3a3a3a,
    #5a5a5a,
    #7f1f7f
  )`,
  cardBg: "#3c3e44",
  text: "#ffffff",
  buttonBg: "#ffffff",
  buttonText: "#1f1f1f",
};

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    background: ${({ theme }) => theme.pageBg};
    color: ${({ theme }) => theme.text};
    font-family: sans-serif;
    transition: all 0.3s ease;
  }
`;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("counter");
  const [theme, setTheme] = useState("dark");

  const loginHandler = () => setIsLoggedIn(true);
  const logoutHandler = () => {
    setIsLoggedIn(false);
    setPage("counter");
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const pages = {
    counter: <Counter />,
    users: <Users />,
    admin: <Admin />,
    rick: <RickAndMorty />,
  };

  return (
    <ThemeProvider theme={theme === "dark" ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Header
        isLoggedIn={isLoggedIn}
        onNavigate={setPage}
        onLogout={logoutHandler}
        toggleTheme={toggleTheme}
        themeName={theme}
      />

      {!isLoggedIn ? <Login onLogin={loginHandler} /> : pages[page]}
    </ThemeProvider>
  );
}
