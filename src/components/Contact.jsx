import { useState } from "react";
import styled from "styled-components";
import { aboutData } from "../data/portfolio";

const Container = styled.div`
  color: #1f2937;
`;

const Title = styled.h2`
  font-size: 36px;
  margin-bottom: 16px;
  color: #ef4444;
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

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-top: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ContactCard = styled.a`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: #f9fafb;
  border-radius: 16px;
  border: 2px solid #e5e7eb;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    border-color: #ef4444;
    transform: translateX(8px);
    box-shadow: 0 8px 24px rgba(239, 68, 68, 0.15);
  }
`;

const IconCircle = styled.div`
  width: 60px;
  height: 60px;
  background: ${(props) => props.$color || "#ef4444"};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
`;

const ContactDetails = styled.div`
  flex: 1;
`;

const ContactLabel = styled.div`
  font-size: 14px;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ContactValue = styled.div`
  font-size: 16px;
  color: #1f2937;
  font-weight: 600;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #374151;
`;

const Input = styled.input`
  padding: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  font-family: inherit;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #ef4444;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  }
`;

const SubmitButton = styled.button`
  padding: 16px 32px;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #dc2626;
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(239, 68, 68, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
  }
`;

const Toast = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: ${(props) => (props.$type === "error" ? "#fee2e2" : "#d1fae5")};
  color: ${(props) => (props.$type === "error" ? "#991b1b" : "#065f46")};
  padding: 16px 24px;
  border-radius: 10px;
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  animation: fadeInOut 3s ease forwards;
  z-index: 9999;
`;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/myzbzpyw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          _subject: "New message from your portfolio site",
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await response.json();
        console.error("Formspree error:", data);
        setError("Error sending message. Please try again.");
        setTimeout(() => setError(""), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
      setError("Something went wrong. Please try again later.");
      setTimeout(() => setError(""), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Container>
      <Title>Contact Me</Title>
      <Subtitle>
        Feel free to reach out to me via email, phone, or through the contact
        form below. I look forward to connecting with you!
      </Subtitle>

      <ContactGrid>
        <ContactInfo>
          <ContactCard href={`mailto:${aboutData.email}`}>
            <IconCircle $color="#ef4444">📧</IconCircle>
            <ContactDetails>
              <ContactLabel>Email</ContactLabel>
              <ContactValue>{aboutData.email}</ContactValue>
            </ContactDetails>
          </ContactCard>
          <ContactCard href={`tel:${aboutData.phone}`}>
            <IconCircle $color="#939ba8ff">📱</IconCircle>
            <ContactDetails>
              <ContactLabel>Phone</ContactLabel>
              <ContactValue>{aboutData.phone}</ContactValue>
            </ContactDetails>
          </ContactCard>

          {/* Remove after updating the LinkedIn
          <ContactCard
            href={aboutData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconCircle $color="#0a66c2">💼</IconCircle>
            <ContactDetails>
              <ContactLabel>LinkedIn</ContactLabel>
              <ContactValue>Connect with me</ContactValue>
            </ContactDetails>
          </ContactCard>
          */}

          <ContactCard
            href={aboutData.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconCircle $color="#2b2f34ff">🤖</IconCircle>
            <ContactDetails>
              <ContactLabel>GitHub</ContactLabel>
              <ContactValue>See my projects</ContactValue>
            </ContactDetails>
          </ContactCard>

          <ContactCard
            as="button"
            disabled={isDownloading}
            onClick={() => {
              if (isDownloading) return;
              setIsDownloading(true);
              const link = document.createElement("a");
              link.href = "/resume.pdf";
              link.download = "Santiago_Fernandez_Lopez_Resume.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              setTimeout(() => setIsDownloading(false), 2000);
            }}
            style={{
              opacity: isDownloading ? 0.6 : 1,
              cursor: isDownloading ? "not-allowed" : "pointer",
              border: "2px solid #e5e7eb",
              width: "100%",
              font: "inherit",
              textAlign: "left",
              background: "#f9fafb",
            }}
          >
            <IconCircle $color="#3b82f6">📄</IconCircle>
            <ContactDetails>
              <ContactLabel>Resume</ContactLabel>
              <ContactValue>
                {isDownloading ? "Downloading..." : "Download PDF"}
              </ContactValue>
            </ContactDetails>
          </ContactCard>

          <ContactCard as="div" style={{ pointerEvents: "none" }}>
            <IconCircle $color="#10b981">📍</IconCircle>
            <ContactDetails>
              <ContactLabel>Location</ContactLabel>
              <ContactValue>{aboutData.location}</ContactValue>
            </ContactDetails>
          </ContactCard>
        </ContactInfo>

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="name">Name</Label>
            <Input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message">Message</Label>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Your message here..."
            />
          </FormGroup>

          {!submitted && !error && (
            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </SubmitButton>
          )}
        </Form>

        {submitted && (
          <Toast $type="success">📧 Message sent successfully!</Toast>
        )}
        {error && <Toast $type="error">❌ {error}</Toast>}
      </ContactGrid>
    </Container>
  );
}

export default Contact;
