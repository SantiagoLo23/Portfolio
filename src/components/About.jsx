import styled from "styled-components";
import { aboutData } from "../data/portfolio";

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

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  padding: 8px 0;
  color: #4b5563;
  font-size: 15px;

  &:before {
    content: "•";
    color: #374151;
    font-weight: bold;
    display: inline-block;
    width: 1em;
    margin-left: -1em;
    padding-right: 0.5em;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
`;

const SkillTag = styled.span`
  background: #3b82f6;
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Badge = styled.span`
  background: #10b981;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 8px;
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

function About() {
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
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section>
        <SectionTitle>Professional Experience</SectionTitle>
        {aboutData.experience.map((exp, index) => (
          <Card key={index} $color="#10b981" style={{ marginBottom: "24px" }}>
            <CardTitle>
              {exp.position}
              <Badge>Recent</Badge>
            </CardTitle>
            <CardSubtitle>
              {exp.company} • {exp.location}
              <br />
              {exp.period}
            </CardSubtitle>
            <CardContent>
              <strong>Key Responsibilities:</strong>
              <List>
                {exp.responsibilities.slice(0, 6).map((resp, i) => (
                  <ListItem key={i}>{resp}</ListItem>
                ))}
              </List>
              <strong style={{ marginTop: "12px", display: "block" }}>
                Achievements:
              </strong>
              <List>
                {exp.achievements.map((ach, i) => (
                  <ListItem key={i}>{ach}</ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        ))}
      </Section>

      <Section>
        <SectionTitle>Technical Skills</SectionTitle>
        <div style={{ marginBottom: "24px" }}>
          <h4
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#1f2937",
            }}
          >
            Programming Languages
          </h4>
          <SkillsGrid>
            {aboutData.skills.programming.map((skill, index) => (
              <SkillTag key={index}>{skill}</SkillTag>
            ))}
          </SkillsGrid>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <h4
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#1f2937",
            }}
          >
            Frameworks & Tools
          </h4>
          <SkillsGrid>
            {[...aboutData.skills.frameworks, ...aboutData.skills.tools].map(
              (skill, index) => (
                <SkillTag key={index} style={{ background: "#10b981" }}>
                  {skill}
                </SkillTag>
              )
            )}
          </SkillsGrid>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <h4
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#1f2937",
            }}
          >
            Engineering Tools
          </h4>
          <SkillsGrid>
            {[
              ...aboutData.skills.embedded,
              ...aboutData.skills.engineering,
            ].map((skill, index) => (
              <SkillTag key={index} style={{ background: "#f59e0b" }}>
                {skill}
              </SkillTag>
            ))}
          </SkillsGrid>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <h4
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#1f2937",
            }}
          >
            Others
          </h4>
          <SkillsGrid>
            {[...aboutData.skills.other].map((skill, index) => (
              <SkillTag key={index} style={{ background: "#f50b0bff" }}>
                {skill}
              </SkillTag>
            ))}
          </SkillsGrid>
        </div>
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
        <SectionTitle>Achievements & Certifications</SectionTitle>
        <Grid>
          {aboutData.achievements.map((achievement, index) => (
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
        <SectionTitle>References</SectionTitle>
        <Grid>
          {aboutData.References.map((ref, index) => (
            <Card key={index} $color="#3bf0f6ff">
              <CardTitle>{ref.name}</CardTitle>
              <CardSubtitle>{ref.position}</CardSubtitle>
              <CardContent>{ref.number}</CardContent>
              <CardContent>{ref.email}</CardContent>
            </Card>
          ))}
        </Grid>
      </Section>
    </Container>
  );
}

export default About;
