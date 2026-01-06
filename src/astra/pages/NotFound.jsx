import React from "react";
import { Link } from "react-router-dom";
import "./pages.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-text">
        The page you’re trying to access doesn’t exist or has been removed.
      </p>

      <Link to="/" className="notfound-button">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
