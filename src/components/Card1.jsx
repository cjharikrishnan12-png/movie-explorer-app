import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import './Card1.css';

function Card1({ movie }) {
  return (
    <Card className="card1">
      <Card.Img
        variant="top"
        src={movie.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image'}
        alt={movie.name}
        className="card1-img"
      />
      <Card.Body>
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text>{movie.language}</Card.Text>
        <Button variant="primary" href={`/product/${movie.id}`} className="btn-primary">
          Go somewhere
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Card1;
