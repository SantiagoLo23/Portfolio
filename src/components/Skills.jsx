import styled from "styled-components";
import { aboutData } from "../data/portfolio";
import { useState } from "react";
import Modal from "./Modal";

const Container = styled.div`
  color: #1f2937;
`;

const Title = styled.h2`
  font-size: 36px;
  margin-bottom: 16px;
  color: #8b5cf6;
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

const SkillsWrap = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
`;

const SkillCategory = styled.div`
  background: #f9fafb;
  border-radius: 12px;
  padding: 20px;
  border-left: 4px solid #8b5cf6;
`;

const CategoryTitle = styled.h4`
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Pill = styled.span`
  background: #8b5cf6;
  color: white;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

const CertGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
`;

const CertCard = styled.div`
  background: #fffbeb;
  border-left: 4px solid #f59e0b;
  border-radius: 12px;
  padding: 16px 20px;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(245, 158, 11, 0.2);
  }
`;

const CertTitle = styled.h4`
  font-size: 15px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 4px;
`;

const CertMeta = styled.p`
  font-size: 13px;
  color: #92400e;
  font-weight: 600;
`;

const CertCardInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

const FileIcon = styled.span`
  font-size: 18px;
  color: #f59e0b;
  flex-shrink: 0;
`;

const categoryColors = {
  programming: "#3b82f6",
  embeddedSystems: "#10b981",
  roboticsAndControl: "#8b5cf6",
  industrialAutomation: "#f59e0b",
  computerVisionAndAI: "#ef4444",
  electronics: "#06b6d4",
  engineeringAndCAD: "#ec4899",
  softwareAndDevelopment: "#6366f1",
};

const categoryLabels = {
  programming: "Programming",
  embeddedSystems: "Embedded Systems",
  roboticsAndControl: "Robotics & Control",
  industrialAutomation: "Industrial Automation",
  computerVisionAndAI: "Computer Vision & AI",
  electronics: "Electronics",
  engineeringAndCAD: "Engineering & CAD",
  softwareAndDevelopment: "Software & Development",
};

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const sortedCerts = [...aboutData.certifications].sort((a, b) => {
    const yearA = parseInt(a.year, 10) || 0;
    const yearB = parseInt(b.year, 10) || 0;
    return yearB - yearA;
  });

  return (
    <Container>
      <Title>Skills & Certifications</Title>
      <Subtitle>
        Technical skills built through coursework and hands-on projects, backed
        by continuous learning
      </Subtitle>

      <SkillsWrap>
        {Object.entries(aboutData.skills).map(([key, items]) => (
          <SkillCategory
            key={key}
            style={{ borderLeftColor: categoryColors[key] }}
          >
            <CategoryTitle>{categoryLabels[key] || key}</CategoryTitle>
            <PillRow>
              {items.map((skill, i) => (
                <Pill
                  key={i}
                  style={{ background: categoryColors[key] }}
                  onClick={() => setSelectedSkill(skill)}
                >
                  {skill.name}
                </Pill>
              ))}
            </PillRow>
          </SkillCategory>
        ))}
      </SkillsWrap>

      <SectionLabel>Courses & Certifications</SectionLabel>
      <CertGrid>
        {sortedCerts.map((cert, index) => (
          <CertCard
            key={index}
            onClick={() => cert.file && setSelectedCert(cert)}
            style={{ cursor: cert.file ? "pointer" : "default" }}
          >
            <CertCardInner>
              <div>
                <CertTitle>{cert.title}</CertTitle>
                <CertMeta>
                  {cert.organization} • {cert.year || cert.period}
                </CertMeta>
              </div>
              {cert.file && <FileIcon>📄</FileIcon>}
            </CertCardInner>
          </CertCard>
        ))}
      </CertGrid>
      <Modal isOpen={!!selectedSkill} onClose={() => setSelectedSkill(null)}>
        {selectedSkill && (
          <div>
            <h2>{selectedSkill.name}</h2>
            <p style={{ color: "#4b5563", marginTop: "16px", lineHeight: 1.7 }}>
              {selectedSkill.description}
            </p>
          </div>
        )}
      </Modal>
      <Modal isOpen={!!selectedCert} onClose={() => setSelectedCert(null)}>
        {selectedCert?.file &&
          (selectedCert.file.endsWith(".pdf") ? (
            <iframe
              src={selectedCert.file}
              title={selectedCert.title}
              width="100%"
              height="600px"
              style={{ border: "none" }}
            />
          ) : (
            <img
              src={selectedCert.file}
              alt={selectedCert.title}
              style={{ width: "100%" }}
            />
          ))}
      </Modal>
    </Container>
  );
}

export default Skills;
