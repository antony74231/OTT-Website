import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w300";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function MyList() {
  const [myList, setMyList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    axios.get(`${BASE_URL}/api/mylist`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setMyList(res.data))
      .catch((err) => console.log(err));
  }, []);

  const removeFromList = (movieId) => {
    const token = localStorage.getItem("token");

    axios.delete(`${BASE_URL}/api/mylist/${movieId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        setMyList(myList.filter((m) => m.movieId !== movieId));
      });
  };

  return (
    <div style={{ padding: "20px", color: "black" }}>
      <h2>❤️ My List</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {myList.map((movie) => (
          <div key={movie.movieId} style={{ width: "200px" }}>
            <img
              src={`${IMAGE_BASE_URL}${movie.poster}`}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <p>{movie.title}</p>
            <button onClick={() => removeFromList(movie.movieId)}>
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyList;
