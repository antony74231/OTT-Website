import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w300";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function SearchMovies() {
  const { query } = useParams();
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      )
      .then((res) => setMovies(res.data.results));
  }, [query]);

  return (
    <div style={{ padding: "20px", color: "black" }}>
      <h2>Search Results for "{query}"</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{ width: "200px", cursor: "pointer" }}
            onClick={() => navigate(`/movies/${movie.id}`)}
          >
            {movie.poster_path && (
              <img
                src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                alt={movie.title}
                style={{ width: "100%", borderRadius: "8px" }}
              />
            )}
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchMovies;
