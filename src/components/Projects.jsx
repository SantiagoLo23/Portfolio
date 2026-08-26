import styled from "styled-components";
import { projects, aboutData } from "../data/portfolio";

const Container = styled.div`
  color: #1f2937;
`;

const Title = styled.h2`
  font-size: 36px;
  margin-bottom: 16px;
  color: #10b981;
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

const SectionLabel = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  margin: 40px 0 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #e5e7eb;
`;

const FeaturedCard = styled.div`
  background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);
  border: 2px solid #10b981;
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 8px;
`;

const FeaturedTag = styled.span`
  display: inline-block;
  background: #10b981;
  color: white;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 16px;
`;

const FeaturedTitle = styled.h3`
  font-size: 24px;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 4px;
`;

const FeaturedSubtitle = styled.p`
  font-size: 14px;
  color: #065f46;
  font-weight: 600;
  margin-bottom: 20px;
`;

const FeaturedList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
`;

const FeaturedItem = styled.li`
  padding: 6px 0;
  color: #374151;
  font-size: 14px;
  display: flex;
  align-items: start;

  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
    font-size: 16px;
    margin-right: 8px;
    flex-shrink: 0;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  margin-top: 12px;
`;

const ProjectNumber = styled.div`
  background: #10b981;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 16px;
`;

const StatusTag = styled.span`
  display: inline-block;
  background: #f3f4f6;
  color: #6b7280;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-left: 10px;
  vertical-align: middle;
`;

const ProjectTitle = styled.h3`
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 12px;
`;

const ProjectRole = styled.div`
  display: inline-block;
  background: #dbeafe;
  color: #1e40af;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 16px;
`;

const ProjectDescription = styled.p`
  font-size: 15px;
  line-height: 1.7;
  color: #4b5563;
  margin-bottom: 20px;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`;

const TechTag = styled.span`
  background: #f3f4f6;
  color: #374151;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
`;

const AchievementsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
`;

const AchievementItem = styled.li`
  padding: 8px 0;
  color: #4b5563;
  font-size: 14px;
  display: flex;
  align-items: start;

  &:before {
    content: "✓";
    color: #10b981;
    font-weight: bold;
    font-size: 18px;
    margin-right: 8px;
    flex-shrink: 0;
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
`;

const LinkButton = styled.a`
  flex: 1;
  text-align: center;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;

  ${(props) =>
    props.$primary
      ? `
    background: #10b981;
    color: white;
    &:hover {
      background: #059669;
      transform: translateY(-2px);
    }
  `
      : `
    background: #f3f4f6;
    color: #374151;
    &:hover {
      background: #e5e7eb;
    }
  `}
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 180px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  margin-top: 20px;
`;

const ProjectCard = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 28px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    border-color: #10b981;
  }
`;

function Projects() {
  const experience = aboutData.experience[0];

  return (
    <Container>
      <Title>Work Experience</Title>
      <Subtitle>
        Professional experience and engineering projects across embedded
        systems, robotics, and automation
      </Subtitle>

      {experience && (
        <>
          <SectionLabel>Work Experience</SectionLabel>
          <FeaturedCard>
            <FeaturedTag>Professional Experience</FeaturedTag>
            <FeaturedTitle>{experience.position}</FeaturedTitle>
            <FeaturedSubtitle>
              {experience.company} • {experience.location} • {experience.period}
            </FeaturedSubtitle>
            <ProjectDescription style={{ marginBottom: 0 }}>
              <strong style={{ color: "#1f2937" }}>
                Key Responsibilities:
              </strong>
            </ProjectDescription>
            <FeaturedList>
              {experience.responsibilities.slice(0, 4).map((resp, i) => (
                <FeaturedItem key={i}>{resp}</FeaturedItem>
              ))}
            </FeaturedList>
            <ProjectDescription style={{ marginTop: "16px", marginBottom: 0 }}>
              <strong style={{ color: "#1f2937" }}>Achievements:</strong>
            </ProjectDescription>
            <FeaturedList>
              {experience.achievements.map((ach, i) => (
                <FeaturedItem key={i}>{ach}</FeaturedItem>
              ))}
            </FeaturedList>
          </FeaturedCard>
        </>
      )}

      <SectionLabel>Engineering Projects</SectionLabel>
      <ProjectsGrid>
        {projects.map((project, index) => (
          <ProjectCard key={project.id}>
            <ProjectNumber>{index + 1}</ProjectNumber>
            <ProjectTitle>
              {project.title}
              <StatusTag>Academic Project</StatusTag>
            </ProjectTitle>
            <ProjectRole>{project.role}</ProjectRole>

            <ProjectDescription>{project.description}</ProjectDescription>

            <div style={{ marginBottom: "12px" }}>
              <strong style={{ fontSize: "14px", color: "#1f2937" }}>
                Technologies:
              </strong>
            </div>
            <TechStack>
              {project.technologies.map((tech, i) => (
                <TechTag key={i}>{tech}</TechTag>
              ))}
            </TechStack>

            <div style={{ marginTop: "16px" }}>
              <strong style={{ fontSize: "14px", color: "#1f2937" }}>
                Key Achievements:
              </strong>
            </div>
            <AchievementsList>
              {project.achievements.map((achievement, i) => (
                <AchievementItem key={i}>{achievement}</AchievementItem>
              ))}
            </AchievementsList>
            {(project.github || project.demo) && (
              <ProjectLinks>
                {project.github && (
                  <LinkButton
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🔗 GitHub
                  </LinkButton>
                )}
                {project.demo && (
                  <LinkButton
                    $primary
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    🚀 Demo
                  </LinkButton>
                )}
              </ProjectLinks>
            )}

            {project.image && (
              <ProjectImage
                style={{ backgroundImage: `url(${project.image})` }}
              />
            )}
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </Container>
  );
}

export default Projects;
