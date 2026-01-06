import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import MovieGrid from "../movieGrid";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function Latest() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    axios.get(
  `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_original_language=ta&sort_by=release_date.desc`
)
      .then((res) => setMovies(res.data.results));
  }, []);

  return <MovieGrid title="Latest Movies" movies={movies} />;
}

export default Latest;
