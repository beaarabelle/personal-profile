import { Container, ListGroup } from "react-bootstrap";

function Skills() {
  return (
    <Container className="custom-container">
      <h1>My Skills 🎀</h1>

      <ListGroup>
        <ListGroup.Item>💻 JavaScript</ListGroup.Item>
        <ListGroup.Item>⚛️ React</ListGroup.Item>
        <ListGroup.Item>🌐 HTML</ListGroup.Item>
        <ListGroup.Item>🎨 CSS</ListGroup.Item>
        <ListGroup.Item>🅱️ Bootstrap</ListGroup.Item>
      </ListGroup>
    </Container>
  );
}

export default Skills;