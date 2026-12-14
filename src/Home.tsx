import { useEffect, useState } from 'react';
import type { Movie, Review } from "./types";
import MovieCard from "./components/MovieCard";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  // Fetch all movies once
  useEffect(() => {
    fetch ("https://localhost:7012/api/Movies")
    .then((response) => response.json())
    .then((data) => setMovies(data))
  }, [])

  useEffect(() => {
    if (movies.length === 0) return;
    Promise.all( // waits until every single one finishes before moving to .then(...)
      movies.map((m) => 
        fetch(`https://localhost:7012/api/Movies/${m.id}`).then((response) =>
          response.json()
        )
      )
    ).then((details: Movie[]) => {
      const allReviews: Review[] = [];
        details.forEach((detail) => {
        if (Array.isArray(detail.reviews)) {
            allReviews.push(...detail.reviews);
          }
        });     
    setReviews(allReviews);
      });
  }, [movies]);

if (movies.length === 0) return <p>No Movie</p>;
  return (
    <div className="row row-cols-1 row-cols-md-3 g-4">
      {movies.map((movie) => (
      <MovieCard key={movie.id} movie={movie} reviews={reviews} />
      ))}
    </div>
  );
}

