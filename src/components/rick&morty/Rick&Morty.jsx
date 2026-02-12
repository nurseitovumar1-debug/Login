import { useEffect, useState } from "react";
import styled from "styled-components";

export default function RickAndMorty() {
  const [characters, setCharacters] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results));
  }, []); // получаем данные и используя их отображаем карточки персонажей

  return (
    <>
      <Page>
        <Grid>
          {characters.map((char) => (
            <Card key={char.id} onClick={() => setSelected(char)}>
              <Image src={char.image} alt={char.name} />

              <Info>
                <Name>{char.name}</Name>

                <Status>
                  <Dot status={char.status} />
                  {char.status} - {char.species}
                </Status>

                <Label>Last known location:</Label>
                <Text>{char.location.name}</Text>

                <Label>First seen in:</Label>
                <Text>{char.origin.name}</Text>
              </Info>
            </Card>
          ))} {/*отображаем карточки персонажей, при клике на которые открывается модалка*/}
        </Grid>
      </Page>

      {selected && (
        <Backdrop onClick={() => setSelected(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalImg src={selected.image} />
            <ModalInfo>
              <h2>{selected.name}</h2>
              <p>Status: {selected.status}</p>
              <p>Species: {selected.species}</p>
              <p>Gender: {selected.gender}</p>
              <p>Origin: {selected.origin.name}</p>
              <p>Location: {selected.location.name}</p>
              <p>Episodes: {selected.episode.length}</p>
            </ModalInfo>
          </Modal>
        </Backdrop>
      )} {/*отображаем модалку с подробной информацией о персонаже*/}
    </>
  );
}

//стили

const Page = styled.div`
  min-height: 100vh;
  padding: 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  display: flex;
  background: #3c3e44;
  border-radius: 12px;
  overflow: hidden;
  color: white;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Image = styled.img`
  width: 140px;
  object-fit: cover;
`;

const Info = styled.div`
  padding: 16px;
`;

const Name = styled.h3`
  margin-bottom: 6px;
`;

const Status = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 14px;
`;

const Dot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ status }) =>
    status === "Alive" ? "green" : status === "Dead" ? "red" : "gray"};
`;

const Label = styled.p`
  font-size: 12px;
  opacity: 0.6;
`;

const Text = styled.p`
  margin-bottom: 10px;
  font-size: 14px;
`;

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Modal = styled.div`
  background: #1f1f1f;
  color: white;
  display: flex;
  border-radius: 12px;
  overflow: hidden;
  width: 700px;
`;

const ModalImg = styled.img`
  width: 300px;
  object-fit: cover;
`;

const ModalInfo = styled.div`
  padding: 24px;

  p {
    margin: 6px 0;
  }
`;
