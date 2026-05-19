 import React from "react";
import "./Navbar.css";

const Navbar = ({ setSearch, user, setPage, onLogout, onLogin }) => {
  return (
    <div className="navbar">
      <h2 className="logo" onClick={() => setPage("home")}>
        NeoGallery
      </h2>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search images..."
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="nav-actions">
        {/* HOME / GALLERY */}
        <button onClick={() => setPage("home")}>Gallery</button>

        {/* UPLOAD (only for logged user) */}
        {user && (
          <button onClick={() => setPage("upload")}>
            Upload
          </button>
        )}
 <button onClick={() => setPage("saved")}>
  ⭐ Saved
</button>
        {/* AUTH BUTTONS */}
        {user ? (
          <button onClick={onLogout}>Logout</button>
        ) : (
          <button onClick={onLogin}>Login</button>
        )}
      </div>
    </div>
  );
};

export default Navbar;