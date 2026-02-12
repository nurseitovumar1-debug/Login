import { useState, useEffect } from "react";
import styled from "styled-components";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [emailIsValid, setEmailIsValid] = useState();

  const [password, setPassword] = useState("");
  const [passwordIsValid, setPasswordIsValid] = useState();

  const [formIsValid, setFormIsValid] = useState(false);
  const [isHuman, setIsHuman] = useState(false); //юзстейты

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);
  const handleHumanChange = (e) => setIsHuman(e.target.checked); // обработчики изменения инпутов и чекбокса

  const handleEmailValidate = () => setEmailIsValid(email.includes("@"));
  const handlePasswordValidate = () =>
    setPasswordIsValid(password.trim().length > 5); 

  useEffect(() => {
    setFormIsValid(email.includes("@") && password.trim().length > 5);
  }, [email, password]); // если email содержит "@" и пароль больше 6 символов то форма валидная, иначе нет

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  }; // простая форма логина с валидацией и подтверждением что пользователь не робот

  return (
    <Page>
      <Form onSubmit={handleSubmit}> {/*простая форма логина с валидацией и подтверждением что пользователь не робот*/}
        <DecorationDiv>
          <h2>Admin Login</h2>
        </DecorationDiv>

        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
            onBlur={handleEmailValidate}
          /> {/*при потере фокуса на инпутах выполняется валидация и отображаются ошибки если данные не валидные*/}
          {emailIsValid === false && <p>Please enter a valid email.</p>}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
            onBlur={handlePasswordValidate}
          /> {/*при потере фокуса на инпутах выполняется валидация и отображаются ошибки если данные не валидные*/}

          {passwordIsValid === false && (
            <p>Please enter a valid password (min 6 characters).</p>
          )} {/*отображаем ошибки валидации если email не содержит "@" или пароль меньше 6 символов*/}
        </div>

        <CheckboxWrapper>
          <input
            type="checkbox"
            id="human"
            checked={isHuman}
            onChange={handleHumanChange}
          />
          <span>I'm not a robot</span>
        </CheckboxWrapper> {/*простая форма логина с валидацией и подтверждением что пользователь не робот*/}

        <button type="submit" disabled={!formIsValid || !isHuman}>
          Login
        </button> {/* кнопка будет не активна пока форма не будет валидной и пользователь не подтвердит что он не робот*/}
      </Form>
    </Page>
  );
}

//стили

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${({ theme }) => theme.pageBg};
  color: ${({ theme }) => theme.text};
  transition: all 0.3s ease;
`;

const DecorationDiv = styled.div`
  height: 60px;
  background: linear-gradient(to right top, #6113fd, #ae04ae);
  border-radius: 15px 15px 0 0;
  text-align: center;
  color: white;

  h2 {
    margin-top: 18px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 320px;
  border-radius: 15px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.cardBg};
  transition: all 0.3s ease;

  div {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 20px;
  }

  label {
    font-weight: bold;
    color: ${({ theme }) => theme.text};
  }

  input[type="email"],
  input[type="password"] {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 20px;
    font-size: 16px;
  }

  p {
    color: red;
    font-size: 14px;
    margin: 0;
  }

  button {
    padding: 10px;
    margin: 10px 20px;
    background: linear-gradient(to right top, #6113fd, #ae04ae);
    color: white;
    border: none;
    border-radius: 20px;
    font-size: 16px;
    cursor: pointer;

    &:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
  }
`;

const CheckboxWrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 20px;
  color: ${({ theme }) => theme.text};

  input {
    width: 16px;
    height: 16px;
    cursor: pointer;
  }

  span {
    font-size: 14px;
    color: gray;
  }
`;
