import React from "react";
import "./SearchBar.css";

const SearchBar = ({ setSearch }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search images by title or tag..."
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;