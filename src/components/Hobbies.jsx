import styled from "styled-components";
import { hobbies } from "../data/portfolio";

const Container = styled.div`
  color: #1f2937;
`;

const Title = styled.h2`
  font-size: 36px;
  margin-bottom: 16px;
  color: #f59e0b;
  font-weight: 800;
  text-align: center;
  padding-bottom: 20px;
  border-bottom: 3px solid #1c2330ff;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #6b7280;
  margin-bottom: 40px;
  font-size: 16px;
`;

const HobbiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  margin-top: 32px;
`;

const HobbyImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 20px;
  transition: transform 0.3s ease, filter 0.3s ease;
  display: block;
`;

const HobbyCard = styled.div`
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  border-radius: 20px;
  padding: 24px;
  transition: all 0.28s ease;
  position: relative;
  overflow: hidden;
  min-height: 320px;

  &:before {
    content: "";
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.18) 0%,
      transparent 70%
    );
    transition: all 0.5s ease;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(245, 158, 11, 0.24);

    &:before {
      top: -60%;
      right: -60%;
    }
  }

  &:hover ${HobbyImage} {
    filter: brightness(1.06) saturate(1.08);
    transform: scale(1.04);
  }

  &:hover::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 20px;
    box-shadow: 0 0 0 3px rgba(253, 230, 138, 0.12) inset;
    pointer-events: none;
  }
`;

const HobbyIcon = styled.div`
  width: 70px;
  height: 70px;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

const HobbyTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: #92400e;
  margin-bottom: 12px;
`;

const HobbyDescription = styled.p`
  font-size: 15px;
  line-height: 1.7;
  color: #78350f;
  margin-bottom: 16px;
`;

const ImportanceSection = styled.div`
  background: rgba(255, 255, 255, 0.6);
  padding: 16px;
  border-radius: 12px;
  margin-top: 16px;
`;

const ImportanceTitle = styled.h4`
  font-size: 14px;
  font-weight: 700;
  color: #92400e;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ImportanceText = styled.p`
  font-size: 14px;
  color: #78350f;
  line-height: 1.6;
`;

const icons = ["🤖", "🎨", "💻"];

function Hobbies() {
  return (
    <Container>
      <Title>My Hobbies & Interests</Title>
      <Subtitle>
        Beyond coding and engineering, these are the passions that drive my
        creativity and continuous learning
      </Subtitle>

      <HobbiesGrid>
        {hobbies.map((hobby, index) => (
          <HobbyCard key={hobby.id}>
            <HobbyImage src={hobby.image} alt={hobby.title} />
            <HobbyIcon>{icons[index % icons.length]}</HobbyIcon>
            <HobbyTitle>{hobby.title}</HobbyTitle>
            <HobbyDescription>{hobby.description}</HobbyDescription>

            <ImportanceSection>
              <ImportanceTitle>Why It Matters</ImportanceTitle>
              <ImportanceText>{hobby.importance}</ImportanceText>
            </ImportanceSection>
          </HobbyCard>
        ))}
      </HobbiesGrid>
    </Container>
  );
}

export default Hobbies;
