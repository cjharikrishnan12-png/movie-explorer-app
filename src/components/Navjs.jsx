import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import './Navjs.css'; // Make sure this CSS file is created and imported

export default function Navjs() {
  return (
    <Navbar className="custom-navbar">
      <Container>
        <Navbar.Brand href="#">MOVIE APP</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#about">About</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}
