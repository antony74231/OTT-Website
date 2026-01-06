import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/AStar.jpg";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import "./navbar.css";

import SignupModal from "./signup";
import LoginModal from "./login";


function Navbar() {
  const navigate = useNavigate();

  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // 🔹 NEW: search text
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
    navigate("/movies");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setShowDropdown(false);
    navigate("/");
  };
  // 🔹 NEW: search handler
  const handleSearch = (e) => {
    e.preventDefault();

    if (!searchText.trim()) return;

    navigate(`/search/${searchText}`);
    setSearchText("");
  };
  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <img src={logo} alt="Logo" />
        </div>

        {/* Links */}
        <div className="navbar-links">
          {!isLoggedIn ? (
            <>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/settings">Settings</Link>
            </>
          ) : (
            <>
              <Link to="/">Home</Link>
              <Link to="/tamil">Tamil</Link>
              <Link to="/popular">Popular</Link>
              <Link to="/latest">Upcoming</Link>
              <Link to="/mylist">My List</Link>
            </>
          )}
        </div>
        {/* 🔹 SEARCH BAR (only after login) */}
        {isLoggedIn && (
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search movies..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="submit">
              <FaSearch />
            </button>
          </form>
        )}
        {/* Right Side */}
        <div className="navbar-actions">
          {!isLoggedIn ? (
            <button
              className="signin-btn"
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
          ) : (
            <div className="profile-wrapper">
              <FaUserCircle
                className="profile-icon"
                onClick={() => setShowDropdown(!showDropdown)}
              />

              {showDropdown && (
                <div className="profile-dropdown">
                  <button onClick={() => navigate("/settings")}>
                    Settings
                  </button>
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* ✅ LOGIN MODAL */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSwitch={() => {
            setShowLogin(false);
            setShowSignup(true); // 👉 switch to signup
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* ✅ SIGNUP MODAL */}
      {showSignup && (
        <SignupModal
          onClose={() => setShowSignup(false)}
          onSwitch={() => {
            setShowSignup(false);
            setShowLogin(true); // 👉 switch to login
          }}
        />
      )}
    </>
  );
}

export default Navbar;
