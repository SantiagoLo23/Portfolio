import styled from "styled-components";
import { aboutData } from "../data/portfolio";
import { hobbiesData } from "../data/portfolio";
import { useState } from "react";
import Modal from "./Modal";

const Container = styled.div`
  color: #1f2937;
`;

const Header = styled.div`
  font-size: 50px;
  color: #3b82f6;
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 3px solid #1c2330ff;
`;

const Name = styled.h1`
  font-size: 42px;
  margin-bottom: 8px;
  color: #1f2937;
  font-weight: 800;
`;

const Title = styled.h2`
  font-size: 24px;
  color: #3b82f6;
  font-weight: 600;
  margin-bottom: 16px;
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h3`
  font-size: 24px;
  color: #1f2937;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e5e7eb;
  font-weight: 700;
`;

const Bio = styled.p`
  font-size: 16px;
  line-height: 1.8;
  color: #4b5563;
  margin-bottom: 24px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
`;

const Card = styled.div`
  background: #f9fafb;
  padding: 20px;
  border-radius: 12px;
  border-left: 4px solid ${(props) => props.$color || "#3b82f6"};
`;

const CardTitle = styled.h4`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #1f2937;
`;

const CardSubtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 12px;
`;

const CardContent = styled.div`
  font-size: 14px;
  color: #4b5563;
  line-height: 1.6;
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  margin-bottom: 60px;
`;

const ProfileImage = styled.img`
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  border: 4px solid #3b82f6;
`;

const HobbyIntro = styled.p`
  font-size: 15px;
  color: #4b5563;
  line-height: 1.7;
  margin-bottom: 16px;
`;

const HobbyStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const HobbyPill = styled.span`
  background: #ecfeff;
  color: #0e7490;
  border: 1px solid #a5f3fc;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(14, 116, 144, 0.2);
  }
`;

function About() {
  const [selectedHobby, setSelectedHobby] = useState(null);
  return (
    <Container>
      <Header>About Me</Header>

      <ProfileSection>
        <div>
          <Name>{aboutData.name}</Name>
          <Title>{aboutData.title}</Title>
        </div>
        <ProfileImage src={aboutData.profilepic} alt="Profile" />
      </ProfileSection>

      <Section>
        <SectionTitle>Professional Profile</SectionTitle>
        <Bio>{aboutData.bio}</Bio>
      </Section>

      <Section>
        <SectionTitle>Education</SectionTitle>
        <Grid>
          {aboutData.education.map((edu, index) => (
            <Card key={index} $color="#3b82f6">
              <CardTitle>{edu.degree}</CardTitle>
              <CardSubtitle>
                {edu.institution} • {edu.period}
              </CardSubtitle>
              <CardContent>
                <strong>GPA:</strong> {edu.gpa}
                <br />
                <strong>Focus:</strong> {edu.focus}
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Languages</SectionTitle>
        <Grid>
          {aboutData.languages.map((lang, index) => (
            <Card key={index} $color="#ef4444">
              <CardTitle>{lang.language}</CardTitle>
              <CardContent>{lang.level}</CardContent>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Leadership & Activities</SectionTitle>
        <Grid>
          {aboutData.leadership.map((achievement, index) => (
            <Card key={index} $color="#8b5cf6">
              <CardTitle>{achievement.title}</CardTitle>
              <CardSubtitle>
                {achievement.organization} •{" "}
                {achievement.year || achievement.period}
              </CardSubtitle>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Beyond Engineering</SectionTitle>
        <HobbyIntro>
          Beyond coding and engineering, I like keeping my hands and mind busy —
          tinkering with electronics, experimenting with AI and computer vision
          side projects, playing guitar, and gaming.
        </HobbyIntro>
        <HobbyStrip>
          {hobbiesData.map((hobby, index) => (
            <HobbyPill
              key={index}
              onClick={() => setSelectedHobby(hobby)}
              style={{ cursor: "pointer" }}
            >
              {hobby.title}
            </HobbyPill>
          ))}
        </HobbyStrip>
      </Section>
      <Modal isOpen={!!selectedHobby} onClose={() => setSelectedHobby(null)}>
        {selectedHobby && (
          <div>
            <h2 style={{ marginBottom: "16px" }}>{selectedHobby.title}</h2>

            {selectedHobby.description && (
              <p
                style={{
                  color: "#4b5563",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                }}
              >
                {selectedHobby.description}
              </p>
            )}

            {selectedHobby.images && selectedHobby.images.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "12px",
                  marginBottom: "20px",
                }}
              >
                {selectedHobby.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${selectedHobby.title} ${i + 1}`}
                    style={{ width: "100%", borderRadius: "8px" }}
                  />
                ))}
              </div>
            )}

            {selectedHobby.video && (
              <video
                src={selectedHobby.video}
                controls
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "20px",
                }}
              />
            )}

            {selectedHobby.list && selectedHobby.list.length > 0 && (
              <ul
                style={{
                  paddingLeft: "20px",
                  color: "#4b5563",
                  lineHeight: 1.8,
                }}
              >
                {selectedHobby.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}

            {!selectedHobby.images &&
              !selectedHobby.video &&
              !selectedHobby.list && (
                <p style={{ color: "#9ca3af", fontStyle: "italic" }}>
                  More coming soon.
                </p>
              )}
          </div>
        )}
      </Modal>
    </Container>
  );
}

export default About;
