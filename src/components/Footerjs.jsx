
import React from 'react';
import Container from 'react-bootstrap/Container';
import './Footerjs.css';

function Footerjs() {
  return (
    <footer className="bg-dark text-white mt-5 py-3">
      <Container className="text-center">
        <p>&copy; {new Date().getFullYear()} Movie App. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footerjs;
