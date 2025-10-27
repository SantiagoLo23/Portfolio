import { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Scene3D from "./components/Scene3D";
import Modal from "./components/Modal";
import About from "./components/About";
import Projects from "./components/Projects";
import Hobbies from "./components/Hobbies";
import Contact from "./components/Contact";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
  }
`;

const AppContainer = styled.div`
  width: 100%;
  height: 100vh;
  overflow: hidden;
`;

const Navigation = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(15, 23, 42, 0.9);
  backdrop-filter: blur(10px);
  padding: 16px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    padding: 12px 16px;
  }
`;

const Logo = styled.h1`
  color: white;
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #3b82f6;
  }

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: 768px) {
    gap: 12px;
  }
`;

const NavButton = styled.button`
  background: transparent;
  border: 2px solid transparent;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s;

  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
  }

  @media (max-width: 768px) {
    padding: 6px 12px;
    font-size: 12px;
  }
`;

function App() {
  const [currentSection, setCurrentSection] = useState(null);

  const handleSectionClick = (section) => {
    setCurrentSection(section);
  };

  const handleCloseModal = () => {
    setCurrentSection(null);
  };

  const renderSectionContent = () => {
    switch (currentSection) {
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "hobbies":
        return <Hobbies />;
      case "contact":
        return <Contact />;
      default:
        return null;
    }
  };

  return (
    <>
      <GlobalStyle />
      <AppContainer>
        {/* Navigation tabs */}
        <Navigation>
          <Logo style={{ pointerEvents: "none" }}>
            Santiago Fernández López
          </Logo>
          <NavLinks>
            <NavButton onClick={() => handleSectionClick("about")}>
              About
            </NavButton>
            <NavButton onClick={() => handleSectionClick("projects")}>
              Projects
            </NavButton>
            <NavButton onClick={() => handleSectionClick("hobbies")}>
              Hobbies
            </NavButton>
            <NavButton onClick={() => handleSectionClick("contact")}>
              Contact
            </NavButton>
          </NavLinks>
        </Navigation>

        {/* 3D Scene */}
        <Scene3D
          onSectionClick={handleSectionClick}
          isModalOpen={currentSection !== null}
        />

        {/* Modal */}
        <Modal isOpen={currentSection !== null} onClose={handleCloseModal}>
          {renderSectionContent()}
        </Modal>
      </AppContainer>
    </>
  );
}

export default App;
