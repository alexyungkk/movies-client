import { Link, useParams } from 'react-router-dom';

export default function MovieDetail() {
  const { id } = useParams<{ id: string }>();

  
  return (
    <div>
      <Link to="/" className="btn btn-outline-secondary btn-sm mb-3">
        &larr; Back to Home
      </Link>

      <h1>Movie Details</h1>
      <p>Selected Movie ID: <strong>{id}</strong></p>
    </div>
  );
}