import styled from "styled-components";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  opacity: ${(props) => (props.$isVisible ? 1 : 0)};
  transition: opacity 0.3s ease;
  pointer-events: ${(props) => (props.$isVisible ? "auto" : "none")};
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  padding: 40px;
  max-width: 900px;
  width: 90%;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
  transform: ${(props) => (props.$isVisible ? "scale(1)" : "scale(0.9)")};
  transition: transform 0.3s ease;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    padding: 24px;
    width: 95%;
    max-height: 90vh;
  }

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #888;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #ef4444;
  color: white;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  z-index: 10;

  &:hover {
    background: #dc2626;
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

let modalStack = [];

function Modal({ isOpen, onClose, children }) {
  const [isVisible, setIsVisible] = useState(false);
  const idRef = useRef(null);
  if (idRef.current === null) {
    idRef.current = Symbol("modal");
  }

  useEffect(() => {
    if (isOpen) {
      if (!modalStack.includes(idRef.current)) {
        modalStack.push(idRef.current);
      }
      setTimeout(() => setIsVisible(true), 10);
      document.body.style.overflow = "hidden";
    } else {
      modalStack = modalStack.filter((id) => id !== idRef.current);
      setIsVisible(false);
      if (modalStack.length === 0) {
        document.body.style.overflow = "unset";
      }
    }

    return () => {
      modalStack = modalStack.filter((id) => id !== idRef.current);
      if (modalStack.length === 0) {
        document.body.style.overflow = "unset";
      }
    };
  }, [isOpen]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        const topId = modalStack[modalStack.length - 1];
        if (topId === idRef.current) {
          onClose();
        }
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <ModalOverlay $isVisible={isVisible} onClick={handleOverlayClick}>
      <ModalContent $isVisible={isVisible}>
        <CloseButton onClick={onClose} aria-label="Close modal">
          ✕
        </CloseButton>
        {children}
      </ModalContent>
    </ModalOverlay>,
    document.body,
  );
}

export default Modal;
