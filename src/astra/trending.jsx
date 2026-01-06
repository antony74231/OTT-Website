import React, { useState } from "react";
import V1 from "../assets/thuppakki1.jpg";
import V2 from "../assets/mersal.jpg";
import V3 from "../assets/theri.jpg";
import V4 from "../assets/kaththi.jpg";
import T1 from "../assets/asuran.jpg";
import T2 from "../assets/maharaja.jpg";

import LoginModal from "./login";

const Trendingnow = () => {
  const [showLogin, setShowLogin] = useState(false);

  const handleMovieClick = () => {
    setShowLogin(true);
  };

  return (
    <>
      <div className="trending" id="trend">
        <h3>Trending Now</h3>

        <div className="trend-image">
          {[V1, V2, V3, V4, T1, T2].map((img, index) => (
            <div
              className="movie-card"
              key={index}
              onClick={handleMovieClick}
            >
              <img src={img} alt="movie" />
              <div className="lock-overlay">🔒</div>
            </div>
          ))}
        </div>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSwitch={() => setShowLogin(false)}
        />
      )}
    </>
  );
};

export default Trendingnow;
