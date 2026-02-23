import { useLocation } from "react-router-dom";
import { Container } from "react-bootstrap";

function SubmissionSuccess() {
  const location = useLocation();
  const { name, email, message } = location.state || {};

  return (
    <Container className="custom-container text-center">
      <h1>Thank you, {name}! 💖</h1>
      <p>Your message has been sent successfully!</p>

      <p><strong>Email:</strong> {email}</p>
      <p><strong>Message:</strong> {message}</p>
    </Container>
  );
}

export default SubmissionSuccess;