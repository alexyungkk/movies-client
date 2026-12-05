import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MovieDetail from './MovieDetail';

interface Genre {
  id: number;
  title: string;
}

interface AudienceRating {
  id: number;
  title: string;
}

interface Movie {
  id: number;
  title: string;
  synopsis: string;
  rating: string;
  runtime: number;
  imageUrl: string;
  relaseDate: string;
  genre: Genre;
  audienceRating: AudienceRating;
  reviews?: Review[] | null; // review can be omiited
}

interface Review {
  id:number;
  movieId: number;
  description: string;
  rating: number;
  createdBy: string;
  createdDate: string;
  user: string;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch ("https://localhost:7012/api/Movies")
    .then((response) => response.json())
    .then((data) => setMovies(data))
  }, [])

    if (!movies) return <p>No Movie</p>
  
  
  useEffect(() => {
    fetch("https://localhost:7012/api/Movies/{id}")
    .then((reviewResponse) => reviewResponse.json())
    .then((reviewData) => setReviews(reviewData))
  }, [])

    if (!reviews) return <p>No Review</p>

  return (
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {movies.map((movie) => (
        <div key={movie.id} className="col">
            <img src={movie.imageUrl} alt={movie.title} style={{ width: '150px' }}/>
              <h1 className="fs-3">{movie.title}</h1>
              <p>Genre: {movie.genre.title}</p>
              <Link to={`/movies/${movie.id}`} className="btn btn-outline-secondary btn-sm mb-3">
                Movies Detials &rarr; 
              </Link>                  
        </div>
      ))}
    </div>
  )
}