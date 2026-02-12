import { useEffect, useState } from "react";
import styled from "styled-components";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []); //чтобы при загрузке компонента выполнялся запрос к API и сохранял полученные данные в состоянии users

  return (
    <Page>
      <Grid>
        {users.map((user) => (
          <Card key={user.id}>
            <Name>{user.name}</Name>
            <Info>Email: {user.email}</Info>
            <Info>Username: {user.username}</Info>
            <Info>Phone: {user.phone}</Info>
            <Info>Website: {user.website}</Info>
          </Card>
        ))} {/*чтобы отображать список пользователей в виде карточек, используя данные из состояния users*/}
      </Grid>
    </Page>
  );
}

//стили

const Page = styled.div`
  min-height: 100vh;
  padding: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #3c3e44;
  border-radius: 12px;
  padding: 20px;
  color: white;
  transition: transform 0.2s;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Name = styled.h3`
  margin-bottom: 10px;
`;

const Info = styled.p`
  font-size: 14px;
  margin: 4px 0;
  opacity: 0.85;
`;
