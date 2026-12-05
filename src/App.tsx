import { Routes, Route, Link } from 'react-router-dom'; // requirement 3
import Home from './Home';
import MovieDetail from './MovieDetail';
import './App.css';


export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
        <Link className="navbar-brand fw-bold" to="/">
        <img src="src/assets/movie.png" alt="Let's Movies" width="32" height="32" />
          Let's Movies
        </Link>
      </header>

      <main className="container my-4 flex-grow-1">
        <Routes>
          // declarative mode r3
          <Route path="/" element={<Home />} /> // showing home
          <Route path="/movies/:id" element={<MovieDetail />} /> // showing MovieDetail
        </Routes>
      </main>

      <footer className="bg-dark text-light border-top border-secondary py-3 text-start">
        <div className="container">© 2026 
        <Link className="link-light fw-bold text-decoration-none me-2" to="/"> Let's Movies </Link>
        <span className="ms-2 text-secondary">Built by Alex Yung</span>
        </div>
      </footer>
    </div>
  );
}