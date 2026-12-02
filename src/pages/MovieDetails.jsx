import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { get } from "../services/httpClient";
import { getMovieImg } from "../utils/getMovieImg";
import "./MovieDetails.css";

function MovieDetails() {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    get(`/movie/${movieId}`)
      .then((data) => setMovie(data))
      .catch((error) => console.error(error));
  }, [movieId]);

  if (!movie) {
    return <p className="loading">Cargando detalles de la película...</p>;
  }

  const imageUrl = getMovieImg(movie.poster_path, 500);

  return (
    <div className="details-container">
      <img src={imageUrl} alt={movie.title} className="details-img" />
      <div className="details-info">
        <h1>{movie.title}</h1>
        <p>
          <strong>Géneros:</strong>{" "}
          {movie.genres?.map((genre) => genre.name).join(", ")}
        </p>
        <p>
          <strong>Fecha de estreno:</strong> {movie.release_date}
        </p>
        <p>
          <strong>Calificación:</strong> ⭐ {movie.vote_average?.toFixed(1)} / 10
        </p>
        <p className="overview">
          <strong>Sinopsis:</strong> {movie.overview || "Sin descripción disponible."}
        </p>
        <Link to="/" className="back-btn">
          ← Volver al catálogo
        </Link>
      </div>
    </div>
  );
}

export default MovieDetails;