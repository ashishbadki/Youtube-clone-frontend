import React from "react";
import "./SearchBar.css";
function SearchBar() {
  return (
    <div className="searchbar-container">
      <form>
        <div className="searchbar-wrapper">
          <input
            id="default-search"
            className="searchbar-input"
            placeholder="Search"
            required
          />
          <button className="searchbar-button">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
              />
            </svg>
          </button>
        </div>
      </form>
      
    </div>
  );
}



export { SearchBar };
