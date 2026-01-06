import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w300";

function Movies() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get(
  `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
)
      .then((res) => {
        setMovies(res.data.results); // ✅ TMDB data is inside results
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Trending Movies</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{ width: "200px", cursor: "pointer",color:"black" }}
            onClick={() => navigate(`/movies/${movie.id}`)} // ✅ CLICK
          >
            <img
              src={`${IMAGE_BASE_URL}${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "8px"}}
            />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
