import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  // ✅ ADD TO MY LIST FUNCTION
  const addToMyList = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again");
        navigate("/");
        return;
      }

      await axios.post(
        `${BASE_URL}/api/mylist/add`,
        {
          movieId: movie.id,
          title: movie.title,
          poster: movie.poster_path,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ MUST BE Bearer
            "Content-Type": "application/json",
          },
        }
      );

      alert("❤️ Added to My List");
    } catch (err) {
      console.error(err.response);
      alert(err.response?.data?.message || "Unauthorized");
    }
  };


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    // Movie details
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
      .then((res) => setMovie(res.data));

    // Trailer
    axios
      .get(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`)
      .then((res) => {
        const trailer = res.data.results.find(
          (v) => v.type === "Trailer" && v.site === "YouTube"
        );
        if (trailer) setTrailerKey(trailer.key);
      });
  }, [id, navigate]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <>
      <div style={{ padding: "30px", display: "flex", gap: "30px", color: "black" }}>
        <img
          src={`${IMAGE_BASE_URL}${movie.poster_path}`}
          alt={movie.title}
          style={{ borderRadius: "10px", height: "90vh" }}
        />

        <div>
          <h1>{movie.title}</h1>
          <p><strong>Release:</strong> {movie.release_date}</p>
          <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
          <p>{movie.overview}</p>

          {trailerKey && (
            <button onClick={() => setShowTrailer(true)}>▶ Watch Trailer</button>
          )}

          <br /><br />

          <button onClick={addToMyList}>❤️ Add to My List</button>
          <button onClick={() => navigate(-1)}>⬅ Back</button>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => setShowTrailer(false)}
        >
          <iframe
            width="80%"
            height="80%"
            src={`https://www.youtube.com/embed/${trailerKey}`}
            allowFullScreen
            title="Trailer"
          ></iframe>
        </div>
      )}
    </>
  );
}

export default MovieDetails;
