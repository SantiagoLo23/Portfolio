import styled from "styled-components";
import { projects } from "../data/portfolio";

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

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  margin-top: 32px;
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
  margin: 16px 0;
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

const ProjectCard = styled.div`
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  padding: 28px;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    border-color: #10b981;
  }
`;

const ProjectImage = styled.div`
  width: 100%;
  height: 200px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  margin-top: auto;
  flex-shrink: 0;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0));
    transform: translateY(40%);
    opacity: 0;
    transition: all 0.4s ease;
    border-radius: 12px;
  }

  &::after {
    content: attr(data-title);
    position: absolute;
    bottom: -20px;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-weight: 700;
    font-size: 16px;
    opacity: 0;
    transition: all 0.4s ease;
  }

  ${ProjectCard}:hover &::before {
    transform: translateY(0);
    opacity: 1;
  }

  ${ProjectCard}:hover &::after {
    bottom: 14px;
    opacity: 1;
  }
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

function Projects() {
  return (
    <Container>
      <Title>My Projects</Title>
      <Subtitle>
        A showcase of my technical projects in embedded systems, backend
        development, computer vision, and DevOps
      </Subtitle>

      <ProjectsGrid>
        {projects.map((project, index) => (
          <ProjectCard key={project.id}>
            <ProjectNumber>{index + 1}</ProjectNumber>
            <ProjectTitle>{project.title}</ProjectTitle>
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

            <ProjectLinks>
              <LinkButton
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                🔗 GitHub
              </LinkButton>

              <LinkButton
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                🚀 Demo
              </LinkButton>
            </ProjectLinks>

            <ProjectImage
              style={{ backgroundImage: `url(${project.image})` }}
              data-title={project.title}
            />
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </Container>
  );
}

export default Projects;
