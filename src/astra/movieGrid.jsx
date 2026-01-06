import React from "react";
import { useNavigate } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w300";

function MovieGrid({ movies, title }) {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>{title}</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{ width: "200px", cursor: "pointer", color: "black" }}
            onClick={() => navigate(`/movies/${movie.id}`)}
          >
            <img
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieGrid;
