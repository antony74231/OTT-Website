import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./ASTRA/navbar";
import ClipLoader from "react-spinners/ClipLoader"; // Importing the loader

import BlurBackground from './ASTRA/image'; // Static import
import About from "./ASTRA/pages/About";
import Contact from "./ASTRA/pages/Contact";
import Settings from "./ASTRA/pages/Settings";
import Home from "./ASTRA/pages/Home";
import SearchResults from './ASTRA/pages/searchres';
import NotFound from './astra/pages/NotFound';

import { useState, useEffect } from "react";
import Movies from "./ASTRA/pages/movies";
import MovieDetails from "./ASTRA/pages/movieDetails";
import Tamil from "./ASTRA/pages/Tamil";
import Popular from "./ASTRA/pages/Popular";
// import Latest from "./ASTRA/pages/Latest";
import SearchMovies from "./ASTRA/pages/SearchMovies";
import MyList from "./ASTRA/pages/myList";

function App() {
  // State to manage loader visibility
  const [loading, setLoading] = useState(true);

  // Simulate loading (e.g., fetching data or waiting for assets)
  useEffect(() => {
    // Simulate a delay (e.g., waiting for data to load)
    setTimeout(() => {
      setLoading(false);
    }, 1500); // Hide loader after 1.5 seconds, adjust as needed
  }, []);

  return (
    <BrowserRouter>
      {/* Navbar should always be visible */}
      <Navbar />

      {/* Loader positioned at the top */}
      {loading && (
        <div className="loader-container">
          <ClipLoader size={50} color="#123abc" />
        </div>
      )}

      {/* Main content */}
      {!loading && (
        <Routes>
          {/* Home page */}
          <Route path="/" element={
            <>
              <BlurBackground />
              <Home />
            </>
          } />

          {/* Other pages */}
          {/* <Route path="/search/:query" element={<SearchResults />} /> */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/settings" element={<Settings />} />

          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />

          <Route path="/tamil" element={<Tamil />} />
          <Route path="/popular" element={<Popular />} />
          {/* <Route path="/latest" element={<Latest/>} /> */}
          <Route path="/mylist" element={<MyList/>} />
          <Route path="/search/:query" element={<SearchMovies />} />



          {/* 404 Not Found page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
