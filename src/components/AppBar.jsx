import React from "react";
import { SearchBar } from "./SearchBar.jsx";
import "./AppBar.css";

function AppBar() {
  return (
    <div className="app-bar">
      <div className="logo-container">
        <img className="youtube-logo" src="Youtubelogo.jpg" alt="YouTube Logo" />
      </div>

      <div className="search-container">
        <SearchBar />
      </div>

      <div className="logout-container">
        Logout
      </div>
    </div>
  );
}

export { AppBar };
