import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import MovieDetails from "../pages/MovieDetails";
import Footer from "../components/Footer";

export function MyRoutes() {
  return (
    <Router>
      <header className="app-header">
        <Link to="/" className="header-link">
          <h1>🎬 Cartelera de Películas</h1>
        </Link>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}