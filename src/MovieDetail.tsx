import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Movie } from './types';

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovies] = useState<Movie | null>(null);

  useEffect(() => {
      fetch (`https://localhost:7012/api/Movies/${id}`)
      .then((response) => response.json())
      .then((data: Movie) => setMovies(data))
    }, [id])

  if (!movie) return <p>Loading...</p>
  
  return (
    <div className="container my-4">
      <div className="row g-4 mb-4">
        <div className="col-md-4">   
          <img src={movie.imageUrl} alt={movie.title} style={{ width: '250px' }}/>
        </div>
      
        <div className="col-md-8 text-start">
          <h1>{movie.title}</h1>
          <p style={{textAlign: "justify"}}>{movie.synopsis}</p>
          <h2>Reviews</h2>
          {Array.isArray(movie.reviews) && movie.reviews.length > 0 ? (
            <ul className="list-unstyled">
              {movie.reviews.map((review) => (
                <li className="rounded p-3 mb-2 bg-secondary text-white" style={{width: 400}} key={review.id}>                  
                  <p className="card-title placeholder-glow" style={{textAlign: "justify"}}>{review.description}</p>
                  <small>{"\n"}By: {review.user?.name} {review.createdDate.slice(0, 10)}</small>
                </li>
              ))}
            </ul>   
          ) : (
            <p>No reviews yet.</p>
          )}
        <Link to="/" className="btn btn-outline-secondary btn-sm mb-3">
          &larr; Back to Home
        </Link>  
        </div>
      </div>       
    </div>
    
  );
}