import React from "react";

function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("about")}>About</li>
        <li onClick={() => setPage("skills")}>Skills</li>
        <li onClick={() => setPage("projects")}>Projects</li>
        <li onClick={() => setPage("contact")}>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;