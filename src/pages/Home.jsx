import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navjs from '../components/Navjs';
import Card1 from '../components/Card1';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  const [movies, setMovie] = useState([]);

  useEffect(() => {
    axios.get('https://api.tvmaze.com/shows')
      .then(response => {
        setMovie(response.data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <div>
      <Navjs />
      <Container className="my-4">
        <Row>
          {movies.map((movie, index) => (
            <Col key={index} md={4} sm={6} xs={12} className="mb-4">
              <Card1 movie={movie} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Home;
