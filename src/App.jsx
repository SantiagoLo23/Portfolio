import { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Scene3D from "./components/Scene3D";
import Modal from "./components/Modal";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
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
    font-size: 16px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: 768px) {
    display: none;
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
`;

const HamburgerButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    display: flex;
  }
`;

const HamburgerLine = styled.span`
  display: block;
  width: 22px;
  height: 2px;
  background: white;
  border-radius: 2px;
  transition: all 0.3s ease;

  ${(props) =>
    props.$isOpen &&
    props.$position === "top" &&
    `transform: translateY(7px) rotate(45deg);`}

  ${(props) => props.$isOpen && props.$position === "middle" && `opacity: 0;`}

  ${(props) =>
    props.$isOpen &&
    props.$position === "bottom" &&
    `transform: translateY(-7px) rotate(-45deg);`}
`;

const MobileMenu = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: ${(props) => (props.$isOpen ? "flex" : "none")};
    flex-direction: column;
    position: fixed;
    top: 56px;
    left: 0;
    right: 0;
    background: rgba(15, 23, 42, 0.97);
    backdrop-filter: blur(10px);
    padding: 12px 16px 20px;
    gap: 8px;
    z-index: 99;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
  }
`;

const MobileNavButton = styled.button`
  background: transparent;
  border: 2px solid transparent;
  color: white;
  padding: 14px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  text-align: left;
  transition: all 0.2s;

  &:hover {
    border-color: #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    color: #3b82f6;
  }
`;

function App() {
  const [currentSection, setCurrentSection] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSectionClick = (section) => {
    setCurrentSection(section);
    setIsMenuOpen(false);
  };

  const handleCloseModal = () => {
    setCurrentSection(null);
  };

  const renderSectionContent = () => {
    switch (currentSection) {
      case "about":
        return <About />;
      case "skills":
        return <Skills />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      default:
        return null;
    }
  };

  const navItems = [
    { key: "about", label: "About Me" },
    { key: "skills", label: "Skills" },
    { key: "projects", label: "Work Experience" },
    { key: "contact", label: "Contact Me" },
  ];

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
            {navItems.map((item) => (
              <NavButton
                key={item.key}
                onClick={() => handleSectionClick(item.key)}
              >
                {item.label}
              </NavButton>
            ))}
          </NavLinks>

          <HamburgerButton
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <HamburgerLine $isOpen={isMenuOpen} $position="top" />
            <HamburgerLine $isOpen={isMenuOpen} $position="middle" />
            <HamburgerLine $isOpen={isMenuOpen} $position="bottom" />
          </HamburgerButton>
        </Navigation>

        <MobileMenu $isOpen={isMenuOpen}>
          {navItems.map((item) => (
            <MobileNavButton
              key={item.key}
              onClick={() => handleSectionClick(item.key)}
            >
              {item.label}
            </MobileNavButton>
          ))}
        </MobileMenu>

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
