import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MovieGrid from "../movieGrid";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Popular() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    axios.get(
  `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
)
      .then((res) => setMovies(res.data.results));
  }, []);

  return <MovieGrid title="Popular Movies" movies={movies} />;
}

export default Popular;
