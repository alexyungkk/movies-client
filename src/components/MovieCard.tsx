import { Link } from "react-router-dom";
import type { Movie, Review } from "../types";

interface MovieCardProps {
  movie: Movie;
  reviews: Review[];
}

export default function MovieCard({ movie, reviews }: MovieCardProps) {
    // filter all reviews to only movie.id's review
    const movieReviews = reviews.filter((r) => r.movieId === movie.id);
    // TO-Do: calculate the average rating
    let score: number | null;
    if (movieReviews.length > 0) {
        let totalRating = 0;
        for (const review of movieReviews) {
            totalRating += review.rating;
        }
        score = totalRating / movieReviews.length;
    } else {
        score = null;
    }

    return (
        <div key={movie.id} className="col">
        <img src={movie.imageUrl} alt={movie.title} style={{ width: '150px' }}/>
            <h1 className="fs-3">{movie.title}</h1>
            <p>Genre: {movie.genre.title}</p>
            <p>
            Average Critic Score:{" "}
            {score !== null ? score.toFixed(1) + " out of 5.0" : "No reviews yet"}                
            </p>
            <Link to={`/movies/${movie.id}`} className="btn btn-outline-secondary btn-sm mb-3">
            Movies Detials &rarr; 
            </Link>                  
        </div>
            );
    }
