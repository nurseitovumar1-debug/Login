import styled from "styled-components";

export default function Admin() {
  const actions = [
    { name: "Create User", action: () => alert("User created!") },
    { name: "Delete User", action: () => alert("User deleted!") },
    { name: "Generate Report", action: () => alert("Report generated!") },
    { name: "Send Notification", action: () => alert("Notification sent!") },
  ]; // массив действий, которые можно выполнять в админ панели, при клике на карточку выполняется соответствующее действие

  return (
    <Page>
      <Header>
        <h1>Welcome to Admin Panel</h1>
      </Header>

      <ActionsGrid>
        {actions.map((a, i) => (
          <ActionCard key={i} onClick={a.action}>
            {a.name}
          </ActionCard>
        ))} {/*отображаем карточки действий, при клике на которые выполняется соответствующее действие*/}
      </ActionsGrid>
    </Page>
  );
}

//стили

const Page = styled.div`
  min-height: 100vh;
  padding: 40px;
`;

const Header = styled.div`
  margin-bottom: 40px;
`;

const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
`;

const ActionCard = styled.div`
  background: ${({ theme }) => theme.cardBg};
  color: ${({ theme }) => theme.text};
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
`;
