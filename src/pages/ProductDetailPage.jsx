import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import Footerjs from '../components/Footerjs';


function ProductDetailPage() {
  const { id } = useParams(); 
  const [movie, setmovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    axios.get(`https://api.tvmaze.com/shows/${id}`)
      .then(response => {
        setmovie(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching movie:", error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!movie) return <p>movie not found.</p>;

  return (
    <Container className="mt-5">
      <Card className="p-4">
       <Card.Img
  variant="top"
  src={movie.image?.original || movie.image?.medium}
  alt={movie.name}
  style={{ width: '100%', maxWidth: '350px', height: 'auto', objectFit: 'contain', margin: '0 auto' }}
/>


        <Card.Body>
          <Card.Title>{movie.name}</Card.Title>
           <Card.Text><strong>Language:</strong> {movie.language}</Card.Text>
  <Card.Text><strong>Type:</strong> {movie.type}</Card.Text>
  <Card.Text><strong>Genres:</strong> {movie.genres?.join(', ')}</Card.Text>
  <Card.Text><strong>Status:</strong> {movie.status}</Card.Text>
  <Card.Text><strong>Premiered:</strong> {movie.premiered}</Card.Text>
  <Card.Text><strong>Runtime:</strong> {movie.runtime} mins</Card.Text>
        <Card.Text>
    <strong>Official Site:</strong>{' '}
    {movie.officialSite ? (
      <a href={movie.officialSite} target="_blank" rel="noopener noreferrer">
        Visit
      </a>
    ) : (
      'N/A'
    )}
  </Card.Text>
        <Card.Text>{movie.time}</Card.Text>
          <Button variant="secondary" onClick={() => navigate('/')}>Back to Home</Button>
        </Card.Body>
         <Footerjs/>
      </Card>
        
    </Container>
       
  );
}

export default ProductDetailPage;
